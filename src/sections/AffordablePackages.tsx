import {
  Anchor,
  Box,
  Container,
  Flex,
  Stack,
  Text,
  Title,
  useMantineTheme,
} from "@mantine/core";
import { FeatureCard } from "../components/FeatureCard";

export function AffordablePackages() {
  const theme = useMantineTheme();

  return (
    <Box bg={theme.other.white} py={{ base: 80, md: 160 }}>
      <Container size={1050}>
        <Flex
          direction={{ base: "column", md: "row" }}
          align="flex-start"
          justify="space-between"
          gap={30}
        >
          <Stack gap={24} maw={507} w="100%" style={{ flexShrink: 0 }}>
            <Box w={94} h={7} bg={theme.other.danger} />

            {/* Title */}
            <Title
              order={2}
              fz={40}
              lh="50px"
              fw={700}
              c={theme.other.textPrimary}
              style={{ letterSpacing: "0.2px" }}
            >
              Affordable Packages
            </Title>

            {/* Description */}
            <Text
              fz={14}
              lh="20px"
              fw={400}
              maw={360}
              c={theme.other.textSecondary}
              style={{ letterSpacing: "0.2px" }}
            >
              Problems trying to resolve the conflict between the two major
              realms of Classical physics: Newtonian mechanics
            </Text>

            {/* Learn More link */}
            <Anchor
              href="#"
              underline="never"
              classNames={{ root: "learnMoreLink" }}
              styles={{
                root: {
                  letterSpacing: "0.2px",
                  color: theme.colors.brand[6],
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  width: "fit-content",
                  fontWeight: 700,
                  fontSize: 14,
                  lineHeight: "24px",
                },
              }}
            >
              Learn More <span className="arrow">›</span>
            </Anchor>
          </Stack>

          {/* RIGHT */}
          <Flex
            direction={{ base: "column", md: "row" }}
            gap={{ base: 24, md: 30 }}
            align={{ base: "stretch", md: "flex-start" }}
            w="100%"
            maw={528}
            style={{ flexShrink: 0 }}
          >
            <FeatureCard
              iconSrc="/images/012-blackboards.svg"
              title="Certified Teacher"
              description="The gradual accumulation of information about"
            />

            <FeatureCard
              iconSrc="/images/013-telescope-1.svg"
              title="Expert instruction"
              description="The gradual accumulation of information about"
            />
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
}
