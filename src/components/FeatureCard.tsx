import { Box, Card, Image, Stack, Text, useMantineTheme } from "@mantine/core";

type FeatureCardProps = {
  iconSrc: string;
  title: string;
  description: string;
};

export function FeatureCard({ iconSrc, title, description }: FeatureCardProps) {
  const theme = useMantineTheme();

  return (
    <Card
      radius={0}
      w={{ base: "100%", sm: 249 }}
      p="35px 40px"
      bg={theme.other.white}
      style={{
        boxShadow: "0px 13px 19px rgba(0,0,0,0.07)",
        flexShrink: 0,
      }}
    >
      <Stack gap={20}>
        <Box
          w={72}
          h={72}
          style={{
            borderRadius: 10,
            background: theme.colors.brand[6],
            display: "grid",
            placeItems: "center",
          }}
        >
          <Image src={iconSrc} w={32} h={32} fit="contain" />
        </Box>

        <Text fw={700} fz={16} lh="24px" c={theme.other.textPrimary}>
          {title}
        </Text>

        <Box w={50} h={2} bg={theme.other.danger} />

        <Text fz={14} lh="20px" c={theme.other.textSecondary}>
          {description}
        </Text>
      </Stack>
    </Card>
  );
}
