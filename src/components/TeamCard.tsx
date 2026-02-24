import {
  Card,
  Image,
  Stack,
  Text,
  Group,
  Anchor,
  useMantineTheme,
} from "@mantine/core";

type TeamCardProps = {
  imageSrc: string;
  name: string;
  role: string;
};

const CARD_W = 238;
const CARD_H = 375;
const IMG_H = 231;
const R = 20;

export function TeamCard({ imageSrc, name, role }: TeamCardProps) {
  const theme = useMantineTheme();

  return (
    <Card
      radius={R}
      p={0}
      w={CARD_W}
      h={CARD_H}
      bg={theme.other.white}
      style={{
        overflow: "hidden",
        boxShadow:
          "0px 13px 19px rgba(0,0,0,0.07), 0px 2px 6px rgba(0,0,0,0.04)",
        flex: `0 0 ${CARD_W}px`,
      }}
    >
      <Image src={imageSrc} alt={name} h={IMG_H} w="100%" fit="cover" />

      <Stack gap={10} align="center" p={30}>
        <Text fw={700} fz={16} lh="24px" c={theme.other.textPrimary} ta="center">
          {name}
        </Text>

        <Text fw={400} fz={12} lh="16px" c={theme.other.textSecondary} ta="center">
          {role}
        </Text>

        <Group gap={20} justify="center" mt={4}>
          <Anchor href="#" aria-label="Facebook">
            <Image src="/images/facebook.svg" alt="fb" w={24} h={24} />
          </Anchor>
          <Anchor href="#" aria-label="Instagram">
            <Image src="/images/instagram.svg" alt="ig" w={24} h={24} />
          </Anchor>
          <Anchor href="#" aria-label="Twitter">
            <Image src="/images/twitter.svg" alt="tw" w={24} h={24} />
          </Anchor>
        </Group>
      </Stack>
    </Card>
  );
}