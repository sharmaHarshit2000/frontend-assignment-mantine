import {
  Anchor,
  Box,
  Button,
  Container,
  Flex,
  Group,
  Image,
  Stack,
  Text,
  Title,
  useMantineTheme,
} from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";

const navLinks = ["Home", "Product", "Pricing", "Contact"];

export function HeaderHero() {
  const theme = useMantineTheme();

  return (
    <Box bg={theme.other.bgLight} py={{ base: 24, md: 40 }}>
      <Container size={1050}>
        {/* Navbar */}
        <Group justify="space-between" align="center" mb={{ base: 24, md: 36 }}>
          <Text
            fw={700}
            fz={24}
            lh="32px"
            style={{ letterSpacing: "0.1px", color: theme.other.textPrimary }}
          >
            Brandname
          </Text>

          <Group gap={35} visibleFrom="md">
            {navLinks.map((l) => (
              <Anchor
                key={l}
                underline="never"
                href="#"
                fw={700}
                fz={14}
                lh="24px"
                style={{
                  letterSpacing: "0.2px",
                  color: theme.other.textSecondary,
                }}
              >
                {l}
              </Anchor>
            ))}
          </Group>

          <Group gap={16} wrap="nowrap">
            <Anchor
              underline="never"
              href="#"
              fw={700}
              fz={14}
              lh="22px"
              style={{ letterSpacing: "0.2px", color: theme.colors.brand[6] }}
            >
              Login
            </Anchor>

            <Button
              radius={5}
              rightSection={<IconArrowRight size={18} />}
              styles={{
                root: {
                  height: 52,
                  paddingLeft: 25,
                  paddingRight: 25,
                  backgroundColor: theme.colors.brand[6],
                },
                label: {
                  fontWeight: 700,
                  fontSize: 14,
                  lineHeight: "22px",
                  letterSpacing: "0.2px",
                },
              }}
            >
              JOIN US
            </Button>
          </Group>
        </Group>

        {/* Hero */}
        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align="center"
          gap={24}
        >
          <Stack gap={14} style={{ maxWidth: 542, flex: 1 }}>
            <Text
              fw={700}
              fz={16}
              lh="24px"
              style={{ letterSpacing: "0.1px", color: theme.colors.brand[6] }}
            >
              Welcome
            </Text>

            <Title
              order={1}
              style={{
                fontWeight: 700,
                fontSize: "clamp(34px, 6vw, 58px)",
                lineHeight: "clamp(44px, 7vw, 80px)",
                letterSpacing: "0.2px",
                color: theme.other.textPrimary,
              }}
            >
              Best Learning <br /> Opportunities
            </Title>

            <Text
              fw={400}
              style={{
                fontSize: "clamp(16px, 2.4vw, 20px)",
                lineHeight: "clamp(24px, 3vw, 30px)",
                letterSpacing: "0.2px",
                color: theme.other.textSecondary,
              }}
            >
              Our goal is to make online <br />
              education work for everyone
            </Text>

            <Group gap={10} wrap="wrap">
              <Button
                radius={5}
                styles={{
                  root: {
                    height: 52,
                    paddingLeft: 25,
                    paddingRight: 25,
                    minWidth: 137,

                    backgroundColor: theme.colors.brand[6],
                  },
                  label: {
                    fontWeight: 700,
                    fontSize: 14,
                    lineHeight: "22px",
                    letterSpacing: "0.2px",
                  },
                }}
              >
                Join Us
              </Button>

              <Button
                variant="outline"
                radius={5}
                styles={{
                  root: {
                    height: 52,
                    paddingLeft: 25,
                    paddingRight: 25,
                    borderColor: theme.colors.brand[6],
                  },
                  label: {
                    fontWeight: 700,
                    fontSize: 14,
                    lineHeight: "22px",
                    letterSpacing: "0.2px",
                    color: theme.colors.brand[6],
                  },
                }}
              >
                Learn More
              </Button>
            </Group>
          </Stack>

          <Image
            src="/images/hero-cover-1.png"
            alt="Hero"
            w={{ base: "100%", md: 559 }}
            h={{ base: "auto", md: 660 }}
            fit="contain"
            style={{ flexShrink: 0 }}
          />
        </Flex>
      </Container>
    </Box>
  );
}
