import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "../components/TextInput";
import Button from "../components/Button";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";
import { Email, Phone, LocationOn } from "@mui/icons-material";

const Container = styled.div`
  padding: 20px 30px;
  padding-bottom: 200px;
  height: 100%;
  overflow-y: scroll;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  @media (max-width: 768px) {
    padding: 20px 12px;
  }
  background: ${({ theme }) => theme.bg};
`;

const Section = styled.div`
  max-width: 1400px;
  width: 100%;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const Title = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  text-align: center;
`;

const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const InfoCard = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: ${({ theme }) => theme.card};
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const IconWrapper = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${({ theme }) => theme.primary + 20};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.primary};
`;

const InfoText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const InfoLabel = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
`;

const InfoValue = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  background: ${({ theme }) => theme.card};
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 2px solid ${({ theme }) => theme.text_secondary + 20};
  border-radius: 8px;
  font-size: 16px;
  font-family: inherit;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text_primary};
  resize: vertical;
  min-height: 120px;
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.primary};
  }
`;

const Contact = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      dispatch(
        openSnackbar({
          message: "Please fill in all required fields",
          severity: "error",
        })
      );
      return;
    }

    setLoading(true);
    
    // Simulate form submission (you can connect this to your backend)
    setTimeout(() => {
      dispatch(
        openSnackbar({
          message: "Thank you for your message! We'll get back to you soon.",
          severity: "success",
        })
      );
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <Container>
      <Section>
        <Title>Contact Us</Title>
        <ContentWrapper>
          <ContactInfo>
            <InfoCard>
              <IconWrapper>
                <Email />
              </IconWrapper>
              <InfoText>
                <InfoLabel>Email</InfoLabel>
                <InfoValue>support@krist.com</InfoValue>
              </InfoText>
            </InfoCard>
            <InfoCard>
              <IconWrapper>
                <Phone />
              </IconWrapper>
              <InfoText>
                <InfoLabel>Phone</InfoLabel>
                <InfoValue>+1 (555) 123-4567</InfoValue>
              </InfoText>
            </InfoCard>
            <InfoCard>
              <IconWrapper>
                <LocationOn />
              </IconWrapper>
              <InfoText>
                <InfoLabel>Address</InfoLabel>
                <InfoValue>123 Fashion Street, Jaipur, Rajasthan, India</InfoValue>
              </InfoText>
            </InfoCard>
          </ContactInfo>
          <Form>
            <TextInput
              label="Your Name *"
              placeholder="Enter your name"
              value={formData.name}
              handelChange={(e) => handleChange("name", e.target.value)}
            />
            <TextInput
              label="Your Email *"
              placeholder="Enter your email"
              value={formData.email}
              handelChange={(e) => handleChange("email", e.target.value)}
            />
            <TextInput
              label="Subject"
              placeholder="Enter subject"
              value={formData.subject}
              handelChange={(e) => handleChange("subject", e.target.value)}
            />
            <div>
              <label style={{ fontSize: "14px", fontWeight: 600, marginBottom: "8px", display: "block", color: "inherit" }}>
                Message *
              </label>
              <TextArea
                placeholder="Enter your message..."
                value={formData.message}
                onChange={(e) => handleChange("message", e.target.value)}
              />
            </div>
            <Button
              text="Send Message"
              onClick={handleSubmit}
              isLoading={loading}
              full
            />
          </Form>
        </ContentWrapper>
      </Section>
    </Container>
  );
};

export default Contact;

