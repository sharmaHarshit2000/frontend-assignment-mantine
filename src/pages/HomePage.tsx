import { Box } from "@mantine/core";
import { HeaderHero } from "../sections/HeaderHero";
import { AffordablePackages } from "../sections/AffordablePackages";
import { TeamCarousel } from "../sections/TeamCarousel";
import { Newsletter } from "../sections/Newsletter";
import { Footer } from "../sections/Footer";

export function HomePage() {
  return (
    <Box>
      <HeaderHero />
      <AffordablePackages />
      <TeamCarousel />
      <Newsletter/>
      <Footer/>
    </Box>
  );
}