import {
  Box,
  Button,
  Container,
  Group,
  Stack,
  Text,
  TextInput,
  Title,
  useMantineTheme,
} from "@mantine/core";
import { useMemo, useState } from "react";

export function Newsletter() {
  const theme = useMantineTheme();
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);

  const error = useMemo(() => {
    if (!touched) return null;
    if (!email.trim()) return "Email is required";
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email.trim());
    return ok ? null : "Please enter a valid email address";
  }, [email, touched]);

  const onSubmit = () => {
    setTouched(true);
    if (error) return;
    console.log("Subscribed:", email.trim());
  };

  return (
    <Box bg={theme.other.bgLight} py={{ base: 80, md: 160 }}>
      <Container size={1050}>
        <Stack align="center" gap={80}>
          <Stack
            align="center"
            gap={10}
            style={{ width: "100%", maxWidth: 691, textAlign: "center" }}
          >
            <Text
              fw={700}
              fz={14}
              lh="24px"
              style={{ letterSpacing: "0.2px" }}
              c={theme.colors.brand[6]}
            >
              Newsletter
            </Text>

            <Title
              order={2}
              fw={700}
              fz={24}
              lh="32px"
              style={{ letterSpacing: "0.1px", color: theme.other.textPrimary }}
            >
              Watch our Courses
            </Title>

            <Text
              fw={500}
              fz={14}
              lh="20px"
              style={{ letterSpacing: "0.2px", maxWidth: 469 }}
              c={theme.other.textSecondary}
            >
              Problems trying to resolve the conflict between the two major
              realms of Classical physics: Newtonian mechanics
            </Text>
          </Stack>

          <Stack gap={6} style={{ width: "100%", maxWidth: 688 }}>
            <Group gap={0} wrap="nowrap" style={{ height: 58 }}>
              <TextInput
                type="email"
                value={email}
                onChange={(e) => setEmail(e.currentTarget.value)}
                onBlur={() => setTouched(true)}
                placeholder="Your Email"
                radius={5}
                styles={{
                  input: {
                    height: 58,
                    border: `1px solid ${theme.other.border}`,
                    background: theme.other.inputBg,
                    fontSize: 14,
                    fontWeight: 500,
                    lineHeight: "28px",
                    paddingLeft: 20,
                    borderTopRightRadius: 0,
                    borderBottomRightRadius: 0,
                    "&::placeholder": {
                      color: theme.other.textSecondary,
                      fontWeight: 500,
                      opacity: 1,
                    },
                  },
                  root: { flex: 1 },
                }}
              />

              <Button
                onClick={onSubmit}
                radius={5}
                styles={{
                  root: {
                    height: 58,
                    paddingLeft: 24,
                    paddingRight: 24,
                    borderTopLeftRadius: 0,
                    borderBottomLeftRadius: 0,
                    background: theme.colors.brand[6],
                  },
                  label: {
                    fontWeight: 500,
                    fontSize: 14,
                    lineHeight: "28px",
                  },
                }}
              >
                Subscribe
              </Button>
            </Group>

            <Box style={{ minHeight: 16 }}>
              {error && (
                <Text fz={12} lh="16px" c="red">
                  {error}
                </Text>
              )}
            </Box>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
