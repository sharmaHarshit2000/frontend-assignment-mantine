import React from "react";
import {
  Box,
  Container,
  Grid,
  Group,
  Image,
  Stack,
  Text,
  useMantineTheme,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

export function Footer() {
  const theme = useMantineTheme();

  const isVerySmall = useMediaQuery("(max-width: 343px)");

  const titleProps = {
    fw: 700,
    fz: 16,
    lh: "24px",
    c: theme.other.textPrimary,
  } as const;

  const linkProps = {
    fw: 700,
    fz: 14,
    lh: "24px",
    c: theme.other.textSecondary,
  } as const;

  const contactTextStyle: React.CSSProperties = {
    wordBreak: "break-word",
    overflowWrap: "anywhere",
  };

  const baseSpan = isVerySmall ? 12 : 6;

  return (
    <Box>
      <Box bg={theme.other.bgGray} py={{ base: 40, md: 50 }}>
        <Container size={1050}>
          <Grid gutter={{ base: 28, sm: 40, md: 30 }}>
            <Grid.Col span={{ base: baseSpan, sm: 4, md: 2 }}>
              <Stack gap={10} align="flex-start">
                <Text {...titleProps}>Company Info</Text>
                <Text {...linkProps}>About Us</Text>
                <Text {...linkProps}>Carrier</Text>
                <Text {...linkProps}>We are hiring</Text>
                <Text {...linkProps}>Blog</Text>
              </Stack>
            </Grid.Col>

            <Grid.Col span={{ base: baseSpan, sm: 4, md: 2 }}>
              <Stack gap={10} align="flex-start">
                <Text {...titleProps}>Legal</Text>
                <Text {...linkProps}>About Us</Text>
                <Text {...linkProps}>Carrier</Text>
                <Text {...linkProps}>We are hiring</Text>
                <Text {...linkProps}>Blog</Text>
              </Stack>
            </Grid.Col>

            <Grid.Col span={{ base: baseSpan, sm: 4, md: 2 }}>
              <Stack gap={10} align="flex-start">
                <Text {...titleProps}>Features</Text>
                <Text {...linkProps}>Business Marketing</Text>
                <Text {...linkProps}>User Analytic</Text>
                <Text {...linkProps}>Live Chat</Text>
                <Text {...linkProps}>Unlimited Support</Text>
              </Stack>
            </Grid.Col>

            <Grid.Col span={{ base: baseSpan, sm: 4, md: 2 }}>
              <Stack gap={10} align="flex-start">
                <Text {...titleProps}>Resources</Text>
                <Text {...linkProps}>IOS &amp; Android</Text>
                <Text {...linkProps}>Watch a Demo</Text>
                <Text {...linkProps}>Customers</Text>
                <Text {...linkProps}>API</Text>
              </Stack>
            </Grid.Col>

            <Grid.Col span={{ base: 12, sm: 12, md: 4 }}>
              <Stack gap={12} align="flex-start" maw={320}>
                <Text {...titleProps}>Get In Touch</Text>

                <Group gap={10} align="flex-start" wrap="nowrap">
                  <Image
                    src="/images/contact.svg"
                    w={20}
                    h={20}
                    alt="Phone"
                    style={{ flexShrink: 0 }}
                  />
                  <Text {...linkProps} style={contactTextStyle}>
                    (480) 555-0103
                  </Text>
                </Group>

                <Group gap={10} align="flex-start" wrap="nowrap">
                  <Image
                    src="/images/location.svg"
                    w={20}
                    h={20}
                    alt="Location"
                    style={{ flexShrink: 0 }}
                  />
                  <Text {...linkProps} style={contactTextStyle}>
                    4517 Washington Ave. Manchester, Kentucky 39495
                  </Text>
                </Group>

                <Group gap={10} align="flex-start" wrap="nowrap">
                  <Image
                    src="/images/email.svg"
                    w={20}
                    h={20}
                    alt="Email"
                    style={{ flexShrink: 0 }}
                  />
                  <Text {...linkProps} style={contactTextStyle}>
                    debra.holt@example.com
                  </Text>
                </Group>
              </Stack>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>

      <Box
        bg={theme.other.white}
        py={25}
        style={{ borderTop: `1px solid ${theme.other.border}` }}
      >
        <Container size={1050}>
          <Group justify="space-between" align="center" wrap="wrap" gap="md">
            <Text
              fw={700}
              fz={14}
              lh="24px"
              c={theme.other.textSecondary}
              w={{ base: "100%", sm: "auto" }}
              ta={{ base: "center", sm: "left" }}
            >
              Made With Love By Figmaland All Right Reserved
            </Text>

            <Group gap={20} justify="center" w={{ base: "100%", sm: "auto" }}>
              <Image src="/images/facebook.svg" w={24} h={24} alt="Facebook" />
              <Image
                src="/images/instagram.svg"
                w={24}
                h={24}
                alt="Instagram"
              />
              <Image src="/images/twitter.svg" w={24} h={24} alt="Twitter" />
            </Group>
          </Group>
        </Container>
      </Box>
    </Box>
  );
}
