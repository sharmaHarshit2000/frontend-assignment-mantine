import {
  Box,
  Container,
  Stack,
  Text,
  Title,
  useMantineTheme,
} from "@mantine/core";
import { TeamCard } from "../components/TeamCard";

const team = [
  {
    imageSrc: "/images/user-cover-1.png",
    name: "Julian Jameson",
    role: "Profession",
  },
  {
    imageSrc: "/images/user-cover-2.png",
    name: "Julian Jameson",
    role: "Profession",
  },
  {
    imageSrc: "/images/user-cover-3.png",
    name: "Julian Jameson",
    role: "Profession",
  },
  {
    imageSrc: "/images/user-cover-4.png",
    name: "Julian Jameson",
    role: "Profession",
  },
];

export function TeamCarousel() {
  const theme = useMantineTheme();

  return (
    <Box bg={theme.other.white} py={{ base: 80, md: 112 }}>
      <Container size={1050}>
        <Stack gap={10}>
          <Text
            fw={700}
            fz={14}
            lh="24px"
            lts="0.2px"
            c={theme.colors.brand[6]}
          >
            Team
          </Text>

          <Title
            order={2}
            fw={700}
            fz={24}
            lh="32px"
            lts="0.1px"
            c={theme.other.textPrimary}
          >
            Get Quality Education
          </Title>

          <Text
            fw={400}
            fz={14}
            lh="20px"
            lts="0.2px"
            maw={470}
            c={theme.other.textSecondary}
          >
            Problems trying to resolve the conflict between the two major realms
            of Classical physics: Newtonian mechanics
          </Text>

          <Box mt={50} className="carouselRow">
            {team.map((m) => (
              <Box key={m.imageSrc} className="carouselItem">
                <TeamCard imageSrc={m.imageSrc} name={m.name} role={m.role} />
              </Box>
            ))}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
