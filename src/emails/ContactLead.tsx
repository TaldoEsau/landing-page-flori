import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

export interface ContactLeadProps {
  name: string;
  email?: string;
  phone?: string;
  message: string;
  interestId?: string;
  businessName: string;
}

export function ContactLead({ name, email, phone, message, interestId, businessName }: ContactLeadProps) {
  return (
    <Html lang="pt-BR">
      <Head />
      <Preview>{`Novo contato de ${name} pelo site`}</Preview>
      <Body style={{ backgroundColor: "#f7f3ec", fontFamily: "Arial, sans-serif", margin: 0 }}>
        <Container style={{ maxWidth: 560, margin: "0 auto", padding: 24 }}>
          <Section
            style={{
              backgroundColor: "#ffffff",
              borderRadius: 12,
              padding: 24,
              border: "1px solid #e7e1d5",
            }}
          >
            <Heading style={{ fontSize: 18, color: "#2f4534", margin: "0 0 8px" }}>
              Novo contato pelo site
            </Heading>
            <Text style={{ color: "#6b6557", margin: "0 0 16px" }}>{businessName}</Text>
            <Hr style={{ borderColor: "#e7e1d5" }} />
            <Text style={{ margin: "12px 0 0" }}>
              <strong>Nome:</strong> {name}
            </Text>
            {email ? (
              <Text style={{ margin: "4px 0 0" }}>
                <strong>E-mail:</strong> {email}
              </Text>
            ) : null}
            {phone ? (
              <Text style={{ margin: "4px 0 0" }}>
                <strong>Telefone:</strong> {phone}
              </Text>
            ) : null}
            {interestId ? (
              <Text style={{ margin: "4px 0 0" }}>
                <strong>Interesse:</strong> {interestId}
              </Text>
            ) : null}
            <Hr style={{ borderColor: "#e7e1d5", margin: "16px 0" }} />
            <Text style={{ whiteSpace: "pre-wrap", color: "#26241f" }}>{message}</Text>
          </Section>
          <Text style={{ color: "#9b9484", fontSize: 12, textAlign: "center", marginTop: 16 }}>
            Enviado pelo formulário de contato do site. Responda este e-mail para falar com o cliente.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

export default ContactLead;
