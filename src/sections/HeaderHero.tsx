import {
  Anchor,
  Box,
  Button,
  Container,
  Grid,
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
    <Box bg={theme.other.bgLight} w="100%" style={{ overflowX: "hidden" }}>
      <Container size={1050} py={{ base: 24, md: 40 }}>
        {/* Mobile navbar */}
        <Group
          hiddenFrom="md"
          justify="space-between"
          align="center"
          mb={24}
          wrap="nowrap"
        >
          <Text
            fw={700}
            fz={24}
            lh="32px"
            style={{
              letterSpacing: "0.1px",
              color: theme.other.textPrimary,
              flexShrink: 0,
            }}
          >
            Brandname
          </Text>

          <Group gap={12} wrap="nowrap" style={{ flexShrink: 0 }}>
            <Anchor
              underline="never"
              href="#"
              fw={700}
              fz={14}
              lh="22px"
              style={{
                letterSpacing: "0.2px",
                color: theme.colors.brand[6],
                whiteSpace: "nowrap",
              }}
            >
              Login
            </Anchor>

            <Button
              radius={5}
              rightSection={<IconArrowRight size={18} />}
              styles={{
                root: {
                  height: 44,
                  paddingLeft: 16,
                  paddingRight: 16,
                  backgroundColor: theme.colors.brand[6],
                  flexShrink: 0,
                  whiteSpace: "nowrap",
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

        {/* Desktop navbar */}
        <Group
          visibleFrom="md"
          justify="space-between"
          align="center"
          mb={36}
          wrap="nowrap"
        >
          <Text
            fw={700}
            fz={24}
            lh="32px"
            style={{ letterSpacing: "0.1px", color: theme.other.textPrimary }}
          >
            Brandname
          </Text>

          <Group gap={35}>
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

          <Group
            gap={45}
            wrap="nowrap"
            w={300}
            justify="flex-end"
            style={{ flexShrink: 0 }}
          >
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

        <Grid align="center" gutter={{ base: 28, md: 24 }}>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Stack gap={14} w="100%" maw={{ base: "100%", md: 542 }}>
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
                      flexShrink: 0,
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
                      flexShrink: 0,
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
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <Box
              w="100%"
              maw={{ base: "100%", md: 559 }}
              mx="auto"
              mt={{ base: 24, md: 0 }}
              style={{ overflow: "hidden" }}
            >
              <Image
                src="/images/hero-cover-1.png"
                alt="Hero"
                w="100%"
                fit="contain"
                style={{
                  display: "block",
                  width: "100%",
                  height: "auto",
                  maxHeight: "clamp(280px, 50vh, 660px)",
                }}
              />
            </Box>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}
