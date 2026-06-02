'use server'

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY_OUVIDORIA);

export async function enviarOuvidoria(formData: FormData) {
  try {
    const nome = formData.get('nome') as string;
    const email = formData.get('email') as string;
    const telefone = formData.get('telefone') as string;
    const tipo = formData.get('tipo') as string;
    const assunto = formData.get('assunto') as string;
    const mensagem = formData.get('mensagem') as string;

    if (!nome || !email || !telefone || !tipo || !assunto || !mensagem) {
      return { sucesso: false, erro: 'Todos os campos obrigatórios devem ser preenchidos.' };
    }

    const dataAtual = new Date();
    const dataFormatada = `${dataAtual.getFullYear()}${(dataAtual.getMonth() + 1).toString().padStart(2, '0')}${dataAtual.getDate().toString().padStart(2, '0')}`;
    const aleatorio = Math.floor(1000 + Math.random() * 9000);
    const protocolo = `OUV-${dataFormatada}-${aleatorio}`;
    const dataHoraEnvio = dataAtual.toLocaleString('pt-BR');

    const remetenteTeste = 'Ouvidoria <onboarding@resend.dev>';

    const envioEmpresa = await resend.emails.send({
      from: remetenteTeste,
      to: 'ouvidoriacorporativagreen@gmail.com',
      replyTo: email,
      subject: `NOVA OUVIDORIA (${tipo}) - Protocolo: ${protocolo}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
          <h2 style="color: #10A09A;">Nova Manifestação - Ouvidoria</h2>
          <hr style="border-top: 1px solid #e2e8f0; margin-top: 20px; margin-bottom: 20px;" />
          <p><strong>Protocolo:</strong> ${protocolo}</p>
          <p><strong>Nome:</strong> ${nome}</p>
          <p><strong>E-mail:</strong> ${email}</p>
          <p><strong>Telefone:</strong> ${telefone}</p>
          <p><strong>Tipo de manifestação:</strong> ${tipo}</p>
          <p><strong>Assunto:</strong> ${assunto}</p>
          <p><strong>Data e hora do envio:</strong> ${dataHoraEnvio}</p>
          <br/>
          <h3>Mensagem:</h3>
          <p style="background: #f8fafc; padding: 15px; border-radius: 8px; font-style: italic;">${mensagem}</p>
        </div>
      `,
    });

    if (envioEmpresa.error) {
      console.error('Erro Resend (Empresa):', envioEmpresa.error);
      return { sucesso: false, erro: 'Erro ao notificar a empresa. Tente novamente.' };
    }

    return { sucesso: true, protocolo };

  } catch (error) {
    console.error('Erro no servidor ao processar ouvidoria:', error);
    return { sucesso: false, erro: 'Ocorreu um erro interno. Tente novamente mais tarde.' };
  }
}