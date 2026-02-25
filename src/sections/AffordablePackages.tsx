import {
  Anchor,
  Box,
  Container,
  SimpleGrid,
  Stack,
  Text,
  Title,
  useMantineTheme,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { FeatureCard } from "../components/FeatureCard";

export function AffordablePackages() {
  const theme = useMantineTheme();

  const twoUpCards = useMediaQuery("(min-width: 576px)");

  return (
    <Box
      bg={theme.other.white}
      py={{ base: 56, md: 160 }}
      style={{ overflowX: "clip" }}
    >
      <Container size={1050}>
        <SimpleGrid
          cols={{ base: 1, md: 2 }}
          spacing={{ base: 32, md: 30 }}
          verticalSpacing={{ base: 28, md: 0 }}
        >
          <Stack w="100%" maw={507} style={{ gap: "clamp(16px, 2vw, 24px)" }}>
            <Box w={94} h={7} bg={theme.other.danger} />
            <Title
              order={2}
              fw={700}
              c={theme.other.textPrimary}
              style={{ letterSpacing: "0.2px" }}
              fz={{ base: 34, sm: 38, md: 40 }}
              lh={{ base: "42px", sm: "48px", md: "50px" }}
            >
              Affordable Packages
            </Title>
            <Text
              fz={14}
              lh="20px"
              fw={400}
              c={theme.other.textSecondary}
              style={{ letterSpacing: "0.2px" }}
              maw={{ base: "100%", md: 360 }}
            >
              Problems trying to resolve the conflict between the two major
              realms of Classical physics: Newtonian mechanics
            </Text>
            <Anchor
              href="#"
              underline="never"
              className="learnMoreLink"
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

          <SimpleGrid
            cols={twoUpCards ? 2 : 1}
            spacing={{ base: 24, md: 30 }}
            w="100%"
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
          </SimpleGrid>
        </SimpleGrid>
      </Container>
    </Box>
  );
}
