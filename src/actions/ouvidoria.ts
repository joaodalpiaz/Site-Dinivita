"use server";

import { Resend } from "resend";
import { z } from "zod";
import escapeHtml from "escape-html";
import { verifyTurnstileToken } from "@/actions/validations";

const resend = new Resend(process.env.RESEND_API_KEY_OUVIDORIA);

const ouvidoriaSchema = z.object({
  nome: z.string().min(2).max(100),
  email: z.string().email().max(100),
  telefone: z.string().min(10).max(20),
  tipo: z.enum(["Reclamação", "Sugestão", "Elogio", "Solicitação", "Denúncia", "Outros"]),
  assunto: z.string().min(3).max(150),
  mensagem: z.string().min(5).max(3000),
  turnstileToken: z.string().min(1),
  lgpd: z.literal("on", { message: "O aceite da LGPD é obrigatório." }),
});

export async function enviarOuvidoria(formData: FormData) {
  try {
    const dadosConvertidos = Object.fromEntries(formData.entries());
    const validacao = ouvidoriaSchema.safeParse(dadosConvertidos);

    if (!validacao.success) {
      return { sucesso: false, erro: "Dados inválidos ou campos obrigatórios não preenchidos." };
    }

    const { nome, email, telefone, tipo, assunto, mensagem, turnstileToken } = validacao.data;

    const isHuman = await verifyTurnstileToken(turnstileToken);
    if (!isHuman) {
      return { sucesso: false, erro: "Falha na verificação de segurança." };
    }

    const safeNome = escapeHtml(nome);
    const safeTelefone = escapeHtml(telefone);
    const safeAssunto = escapeHtml(assunto);
    const safeMensagem = escapeHtml(mensagem);

    const dataAtual = new Date();
    const protocolo = `OUV-${dataAtual.getFullYear()}${(dataAtual.getMonth() + 1).toString().padStart(2, '0')}${dataAtual.getDate().toString().padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;

    const destinatario = process.env.OUVIDORIA_RECIPIENT_EMAIL?.trim();
    if (!destinatario) {
      throw new Error("OUVIDORIA_RECIPIENT_EMAIL não configurada.");
    }

    const { error } = await resend.emails.send({
      from: "Ouvidoria <onboarding@resend.dev>",
      to: destinatario,
      replyTo: email,
      subject: `NOVA OUVIDORIA (${tipo}) - Protocolo: ${protocolo}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
          <h2 style="color: #10A09A;">Nova Manifestação - Ouvidoria</h2>
          <hr style="border-top: 1px solid #e2e8f0; margin-top: 20px; margin-bottom: 20px;" />
          <p><strong>Protocolo:</strong> ${protocolo}</p>
          <p><strong>Nome:</strong> ${safeNome}</p>
          <p><strong>E-mail:</strong> ${email}</p>
          <p><strong>Telefone:</strong> ${safeTelefone}</p>
          <p><strong>Tipo de manifestação:</strong> ${tipo}</p>
          <p><strong>Assunto:</strong> ${safeAssunto}</p>
          <p><strong>Data e hora do envio:</strong> ${dataAtual.toLocaleString('pt-BR')}</p>
          <br/>
          <h3>Mensagem:</h3>
          <p style="background: #f8fafc; padding: 15px; border-radius: 8px; font-style: italic;">${safeMensagem}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Erro Resend Ouvidoria:", error);
      return { sucesso: false, erro: "Erro ao registrar manifestação. Tente novamente." };
    }

    return { sucesso: true, protocolo };

  } catch (error) {
    console.error("Erro Crítico Ouvidoria:", error);
    return { sucesso: false, erro: "Ocorreu um erro interno do servidor." };
  }
}