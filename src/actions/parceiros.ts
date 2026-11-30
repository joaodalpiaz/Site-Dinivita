"use server";

import { Resend } from "resend";
import { z } from "zod";
import escapeHtml from "escape-html";
import { validateCPF, validateCNPJ, verifyTurnstileToken } from "@/actions/validations"; 

const resend = new Resend(process.env.RESEND_API_KEY);

const parceiroSchema = z.object({
  tipo: z.enum(["Empresa", "Profissional Liberal"]),
  nomeOuRazao: z.string().min(2).max(150),
  fantasia: z.string().max(150).optional(),
  documento: z.string(),
  email: z.string().email().max(100),
  whatsapp: z.string().min(10).max(20),
  mensagem: z.string().min(5).max(3000),
  turnstileToken: z.string().min(1, "Validação de segurança ausente"),
}).superRefine((data, ctx) => {
  if (data.tipo === "Empresa" && !validateCNPJ(data.documento)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "CNPJ Inválido", path: ["documento"] });
  }
  if (data.tipo === "Profissional Liberal" && !validateCPF(data.documento)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "CPF Inválido", path: ["documento"] });
  }
});

export async function submeterParceria(dadosBrutos: unknown, tipoOriginal: "Empresa" | "Profissional Liberal") {
  try {
    const validacao = parceiroSchema.safeParse({ ...(dadosBrutos as object), tipo: tipoOriginal });
    
    if (!validacao.success) {
      return { success: false, message: "Dados inválidos. Verifique os campos e o documento informado." };
    }

    const { tipo, nomeOuRazao, fantasia, documento, email, whatsapp, mensagem, turnstileToken } = validacao.data;

    const isHuman = await verifyTurnstileToken(turnstileToken);
    if (!isHuman) {
      return { success: false, message: "Falha na verificação anti-spam." };
    }

    const safeNome = escapeHtml(nomeOuRazao);
    const safeFantasia = fantasia ? escapeHtml(fantasia) : "";
    const safeDoc = escapeHtml(documento);
    const safeWhatsapp = escapeHtml(whatsapp);
    const safeMensagem = escapeHtml(mensagem);

    const destinatario = process.env.PARCEIROS_RECIPIENT_EMAIL?.trim();
    if (!destinatario) {
      throw new Error("PARCEIROS_RECIPIENT_EMAIL não configurada.");
    }

    const { error } = await resend.emails.send({
      from: "Green Innovation Web <onboarding@resend.dev>",
      to: [destinatario],
      subject: `NOVO PARCEIRO (${tipo}): ${safeNome}`,
      replyTo: email,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
          <h2 style="color: #10A09A;">Novo Pedido de Parceria Divinità</h2>
          <hr style="border-top: 1px solid #e2e8f0; margin-top: 20px; margin-bottom: 20px;" />
          <ul style="list-style: none; padding: 0; line-height: 1.8;">
            <li><strong>Tipo:</strong> ${tipo}</li>
            <li><strong>Nome/Razão Social:</strong> ${safeNome}</li>
            ${safeFantasia ? `<li><strong>Nome Fantasia:</strong> ${safeFantasia}</li>` : ""}
            <li><strong>Documento:</strong> ${safeDoc}</li>
            <li><strong>E-mail:</strong> ${email}</li>
            <li><strong>WhatsApp:</strong> ${safeWhatsapp}</li>
          </ul>
          <h3>Mensagem da intenção:</h3>
          <p style="background: #f8fafc; padding: 15px; border-radius: 8px; font-style: italic;">"${safeMensagem}"</p>
        </div>
      `,
    });

    if (error) {
      console.error("Erro Resend Parceiros:", error);
      return { success: false, message: "Erro ao notificar a equipe. Tente novamente mais tarde." };
    }

    return { success: true, message: "Sua proposta foi enviada com sucesso!" };

  } catch (error) {
    console.error("Erro Crítico Parceiros:", error);
    return { success: false, message: "Ocorreu um erro inesperado." };
  }
}