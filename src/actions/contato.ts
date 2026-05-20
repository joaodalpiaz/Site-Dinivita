"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type ContatoData = {
  nome: string;
  email: string;
  telefone: string;
  mensagem: string;
};

export async function enviarContato(dados: ContatoData) {
  try {
    const { error } = await resend.emails.send({
      from: "Site Divinità <onboarding@resend.dev>", 
      to: ["comercialgreeninnovation@outlook.com"],
      subject: `NOVO CONTATO PELO SITE: ${dados.nome}`,
      replyTo: dados.email, 
      html: `
        <div style="font-family: sans-serif; color: #333; max-width: 600px; padding: 20px; border: 1px solid #eee; border-radius: 12px;">
          <h2 style="color: #10A09A;">Nova Mensagem de Contato</h2>
          <p>Você recebeu uma nova mensagem através do formulário de contato do site.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
          
          <p><strong>Nome:</strong> ${dados.nome}</p>
          <p><strong>E-mail:</strong> ${dados.email}</p>
          <p><strong>Telefone/WhatsApp:</strong> ${dados.telefone}</p>
          
          <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin-top: 20px;">
            <p><strong>Mensagem:</strong></p>
            <p style="white-space: pre-wrap;">${dados.mensagem}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Erro Resend:", error);
      return { success: false, message: "Não foi possível enviar sua mensagem agora." };
    }

    return { success: true, message: "Mensagem enviada com sucesso! Responderemos em breve." };

  } catch (error) {
    console.error("Erro crítico:", error);
    return { success: false, message: "Ocorreu um erro inesperado no servidor." };
  }
}