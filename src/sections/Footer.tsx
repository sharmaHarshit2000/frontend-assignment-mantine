import { Box, Container, Group, Stack, Text, Image, useMantineTheme } from "@mantine/core";

export function Footer() {
  const theme = useMantineTheme();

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

  return (
    <Box>
      <Box bg={theme.other.bgGray} py={{ base: 32, sm: 50 }}>
        <Container size={1050}>
          <Group justify="space-between" align="flex-start" wrap="wrap" gap="xl">
            <Stack gap={10} w={{ base: "100%", sm: "auto" }}>
              <Text {...titleProps}>Company Info</Text>
              <Text {...linkProps}>About Us</Text>
              <Text {...linkProps}>Carrier</Text>
              <Text {...linkProps}>We are hiring</Text>
              <Text {...linkProps}>Blog</Text>
            </Stack>

            <Stack gap={10} w={{ base: "100%", sm: "auto" }}>
              <Text {...titleProps}>Legal</Text>
              <Text {...linkProps}>About Us</Text>
              <Text {...linkProps}>Carrier</Text>
              <Text {...linkProps}>We are hiring</Text>
              <Text {...linkProps}>Blog</Text>
            </Stack>

            <Stack gap={10} w={{ base: "100%", sm: "auto" }}>
              <Text {...titleProps}>Features</Text>
              <Text {...linkProps}>Business Marketing</Text>
              <Text {...linkProps}>User Analytic</Text>
              <Text {...linkProps}>Live Chat</Text>
              <Text {...linkProps}>Unlimited Support</Text>
            </Stack>

            <Stack gap={10} w={{ base: "100%", sm: "auto" }}>
              <Text {...titleProps}>Resources</Text>
              <Text {...linkProps}>IOS & Android</Text>
              <Text {...linkProps}>Watch a Demo</Text>
              <Text {...linkProps}>Customers</Text>
              <Text {...linkProps}>API</Text>
            </Stack>

            <Stack gap={12} w={{ base: "100%", sm: "auto" }} style={{ maxWidth: 290 }}>
              <Text {...titleProps}>Get In Touch</Text>

              <Group gap={10} wrap="nowrap">
                <Image src="/images/contact.svg" w={20} h={20} />
                <Text {...linkProps}>(480) 555-0103</Text>
              </Group>

              <Group gap={10} align="flex-start" wrap="nowrap">
                <Image src="/images/location.svg" w={20} h={20} />
                <Text {...linkProps}>
                  4517 Washington Ave. Manchester, Kentucky 39495
                </Text>
              </Group>

              <Group gap={10} wrap="nowrap">
                <Image src="/images/email.svg" w={20} h={20} />
                <Text {...linkProps}>debra.holt@example.com</Text>
              </Group>
            </Stack>
          </Group>
        </Container>
      </Box>

      <Box bg={theme.other.white} py={25} style={{ borderTop: `1px solid ${theme.other.border}` }}>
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
              <Image src="/images/facebook.svg" w={24} h={24} />
              <Image src="/images/instagram.svg" w={24} h={24} />
              <Image src="/images/twitter.svg" w={24} h={24} />
            </Group>
          </Group>
        </Container>
      </Box>
    </Box>
  );
}