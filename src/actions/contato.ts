"use server";

import { Resend } from "resend";
import { z } from "zod";
import escapeHtml from "escape-html";
import { verifyTurnstileToken } from "@/actions/validations";

const resend = new Resend(process.env.RESEND_API_KEY);

const contatoSchema = z.object({
  nome: z.string().min(2, "Nome inválido").max(100, "Nome muito longo"),
  email: z.string().email("E-mail inválido").max(100),
  telefone: z.string().min(10, "Telefone inválido").max(20),
  mensagem: z.string().min(5, "Mensagem muito curta").max(3000, "Mensagem excede o limite"),
  turnstileToken: z.string().min(1, "Validação de segurança ausente"),
});

export async function enviarContato(dadosBrutos: unknown) {
  try {
    const validacao = contatoSchema.safeParse(dadosBrutos);
    
    if (!validacao.success) {
      return { success: false, message: "Dados preenchidos incorretamente. Verifique os campos." };
    }

    const { nome, email, telefone, mensagem, turnstileToken } = validacao.data;

    const isHuman = await verifyTurnstileToken(turnstileToken);
    if (!isHuman) {
      return { success: false, message: "Falha na verificação de segurança. Tente novamente." };
    }

    const safeNome = escapeHtml(nome);
    const safeTelefone = escapeHtml(telefone);
    const safeMensagem = escapeHtml(mensagem);

    const { error } = await resend.emails.send({
      from: "Site Divinità <onboarding@resend.dev>", 
      to: ["comercialgreeninnovation@outlook.com"],
      subject: `NOVO CONTATO PELO SITE: ${safeNome}`,
      replyTo: email, 
      html: `
        <div style="font-family: sans-serif; color: #333; max-width: 600px; padding: 20px; border: 1px solid #eee; border-radius: 12px;">
          <h2 style="color: #10A09A;">Nova Mensagem de Contato</h2>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
          <p><strong>Nome:</strong> ${safeNome}</p>
          <p><strong>E-mail:</strong> ${email}</p>
          <p><strong>Telefone:</strong> ${safeTelefone}</p>
          <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin-top: 20px;">
            <p><strong>Mensagem:</strong></p>
            <p style="white-space: pre-wrap;">${safeMensagem}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Erro Resend Contato:", error);
      return { success: false, message: "Não foi possível enviar sua mensagem no momento." };
    }

    return { success: true, message: "Mensagem enviada com sucesso! Responderemos em breve." };

  } catch (error) {
    console.error("Erro Crítico Contato:", error);
    return { success: false, message: "Ocorreu um erro inesperado no servidor." };
  }
}