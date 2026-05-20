"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type FormData = {
  nomeOuRazao: string;
  fantasia?: string;
  documento: string;
  email: string;
  whatsapp: string;
  mensagem: string;
};

export async function submeterParceria(dados: FormData, tipo: "Empresa" | "Profissional Liberal") {
  try {
    const { error: emailError } = await resend.emails.send({
      from: "Green Innovation Web <onboarding@resend.dev>", // Mude para o seu domínio verificado depois, ex: contato@greeninnovation.com.br
      to: ["comercialgreeninnovation@outlook.com"],
      subject: `NOVO PARCEIRO PELO SITE(${tipo}): ${dados.nomeOuRazao}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
          <h2 style="color: #10A09A;">Novo Pedido de Parceria Divinità</h2>
          <p>Recebemos uma nova intenção de parceria através do site oficial.</p>
          <hr style="border-top: 1px solid #e2e8f0; margin-top: 20px; margin-bottom: 20px;" />
          <ul style="list-style: none; padding: 0; line-height: 1.8;">
            <li><strong>Tipo de Parceiro:</strong> ${tipo}</li>
            <li><strong>Nome/Razão Social:</strong> ${dados.nomeOuRazao}</li>
            ${dados.fantasia ? `<li><strong>Nome Fantasia:</strong> ${dados.fantasia}</li>` : ""}
            <li><strong>Documento (CPF/CNPJ):</strong> ${dados.documento}</li>
            <li><strong>E-mail:</strong> ${dados.email}</li>
            <li><strong>WhatsApp:</strong> ${dados.whatsapp}</li>
          </ul>
          <h3>Mensagem da intenção:</h3>
          <p style="background: #f8fafc; padding: 15px; border-radius: 8px; font-style: italic;">"${dados.mensagem}"</p>
        </div>
      `,
    });

    if (emailError) {
      console.error("Erro no envio de e-mail:", emailError);
      return { success: false, message: "Erro ao enviar o e-mail para a equipe comercial. Tente novamente." };
    }

    return { success: true, message: "Sua proposta foi enviada com sucesso! Nossa equipe entrará em contato em breve." };

  } catch (error) {
    console.error("Erro crítico no servidor:", error);
    return { success: false, message: "Ocorreu um erro inesperado. Por favor, tente novamente mais tarde." };
  }
}