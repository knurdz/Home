import { Prisma, PrismaClient } from "@prisma/client";
import {
  deepRewriteMediaJson,
  rewriteMediaPath,
  rewriteMediaPathsInText,
} from "../src/lib/media-paths";

const prisma = new PrismaClient();

function asInputJson(value: unknown): Prisma.InputJsonValue | typeof Prisma.JsonNull {
  if (value === null || value === undefined) return Prisma.JsonNull;
  return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
}

async function main() {
  let updates = 0;

  for (const row of await prisma.bannerSlide.findMany()) {
    const image = rewriteMediaPath(row.image)!;
    if (image !== row.image) {
      await prisma.bannerSlide.update({ where: { id: row.id }, data: { image } });
      updates += 1;
    }
  }

  for (const row of await prisma.galleryItem.findMany()) {
    const src = rewriteMediaPath(row.src)!;
    if (src !== row.src) {
      await prisma.galleryItem.update({ where: { id: row.id }, data: { src } });
      updates += 1;
    }
  }

  for (const row of await prisma.partner.findMany()) {
    const logo = rewriteMediaPath(row.logo)!;
    const logoLight = row.logoLight ? rewriteMediaPath(row.logoLight)! : null;
    if (logo !== row.logo || logoLight !== row.logoLight) {
      await prisma.partner.update({
        where: { id: row.id },
        data: { logo, logoLight },
      });
      updates += 1;
    }
  }

  for (const row of await prisma.strategicPartner.findMany()) {
    const logo = rewriteMediaPath(row.logo)!;
    if (logo !== row.logo) {
      await prisma.strategicPartner.update({
        where: { id: row.id },
        data: { logo },
      });
      updates += 1;
    }
  }

  for (const row of await prisma.member.findMany()) {
    const image = rewriteMediaPath(row.image)!;
    if (image !== row.image) {
      await prisma.member.update({ where: { id: row.id }, data: { image } });
      updates += 1;
    }
  }

  for (const row of await prisma.project.findMany()) {
    const banner = rewriteMediaPath(row.banner)!;
    const bannerLight = row.bannerLight
      ? rewriteMediaPath(row.bannerLight)!
      : null;
    const bodyMarkdown = rewriteMediaPathsInText(row.bodyMarkdown);
    if (
      banner !== row.banner ||
      bannerLight !== row.bannerLight ||
      bodyMarkdown !== row.bodyMarkdown
    ) {
      await prisma.project.update({
        where: { slug: row.slug },
        data: { banner, bannerLight, bodyMarkdown },
      });
      updates += 1;
    }
  }

  for (const row of await prisma.event.findMany()) {
    const image = rewriteMediaPath(row.image)!;
    const logo = rewriteMediaPath(row.logo)!;
    const secondaryLogo = row.secondaryLogo
      ? rewriteMediaPath(row.secondaryLogo)!
      : null;
    const gallery = asInputJson(deepRewriteMediaJson(row.gallery));
    const gallerySections = asInputJson(deepRewriteMediaJson(row.gallerySections));
    const organizerModules = asInputJson(
      deepRewriteMediaJson(row.organizerModules),
    );
    const bodyMarkdown = rewriteMediaPathsInText(row.bodyMarkdown);
    if (
      image !== row.image ||
      logo !== row.logo ||
      secondaryLogo !== row.secondaryLogo ||
      JSON.stringify(gallery) !== JSON.stringify(row.gallery) ||
      JSON.stringify(gallerySections) !== JSON.stringify(row.gallerySections) ||
      JSON.stringify(organizerModules) !== JSON.stringify(row.organizerModules) ||
      bodyMarkdown !== row.bodyMarkdown
    ) {
      await prisma.event.update({
        where: { slug: row.slug },
        data: {
          image,
          logo,
          secondaryLogo,
          gallery,
          gallerySections,
          organizerModules,
          bodyMarkdown,
        },
      });
      updates += 1;
    }
  }

  for (const row of await prisma.achievement.findMany()) {
    const image = row.image ? rewriteMediaPath(row.image)! : null;
    const gallery = asInputJson(deepRewriteMediaJson(row.gallery));
    const bodyMarkdown = rewriteMediaPathsInText(row.bodyMarkdown);
    if (
      image !== row.image ||
      JSON.stringify(gallery) !== JSON.stringify(row.gallery) ||
      bodyMarkdown !== row.bodyMarkdown
    ) {
      await prisma.achievement.update({
        where: { slug: row.slug },
        data: { image, gallery, bodyMarkdown },
      });
      updates += 1;
    }
  }

  for (const row of await prisma.blogPost.findMany()) {
    const image = row.image ? rewriteMediaPath(row.image)! : null;
    const authorImage = row.authorImage
      ? rewriteMediaPath(row.authorImage)!
      : null;
    const bodyMarkdown = rewriteMediaPathsInText(row.bodyMarkdown);
    if (
      image !== row.image ||
      authorImage !== row.authorImage ||
      bodyMarkdown !== row.bodyMarkdown
    ) {
      await prisma.blogPost.update({
        where: { slug: row.slug },
        data: { image, authorImage, bodyMarkdown },
      });
      updates += 1;
    }
  }

  console.log(`Rewrote media URLs on ${updates} row(s).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());