"use client";
import React from "react";
import { SocialCloud } from "@/components/ui/footer-section-1-utils/social-cloud";
import { motion, Variants } from "motion/react";
import { SilverMark } from "@/components/silver-mark";

const links = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
  { label: "Telegram", href: "https://t.me/SilverXMM" },
  { label: "Email", href: "mailto:silverxmdev@gmail.com" },
];

export default function Footer1() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20,
      },
    },
  };

  return (
    <footer className="w-full overflow-hidden bg-background pb-28 pt-12 text-foreground sm:pb-12">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        variants={containerVariants}
        className="container mx-auto mb-12 flex flex-col items-center gap-10 px-4"
      >
        <motion.div variants={itemVariants} className="flex justify-center">
          <SilverMark className="flex-col gap-3" />
        </motion.div>

        <motion.nav
          variants={itemVariants}
          className="relative z-10 flex flex-wrap justify-center gap-x-8 gap-y-4 text-base font-medium"
        >
          {links.map((item) => {
            const external = item.href.startsWith("http");
            return (
              <motion.a
                key={item.label}
                href={item.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="group relative px-2 py-1"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-foreground">
                  {item.label}
                </span>
                <motion.span
                  className="absolute inset-0 -z-0 origin-center rounded-md bg-accent"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
              </motion.a>
            );
          })}
        </motion.nav>

        <motion.div variants={itemVariants} className="flex flex-col items-center gap-3">
          <SocialCloud className="text-foreground" />
          <p className="text-center text-xs text-muted-foreground">
            @SilverXMM · @delsovibe · @Silverxwkia · silverxmdev@gmail.com
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        className="h-12 w-full border-y border-foreground bg-[repeating-linear-gradient(315deg,currentColor_0,currentColor_1px,transparent_0,transparent_50%)] opacity-10"
        style={{ backgroundSize: "10px 10px" }}
        initial={{ backgroundPositionX: "0%" }}
        whileInView={{ backgroundPositionX: "100%" }}
        viewport={{ once: true }}
        transition={{
          ease: "linear",
          duration: 20,
        }}
      />

      <motion.div
        className="container mx-auto mt-8 px-4 text-center text-sm text-muted-foreground"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={itemVariants}
      >
        <p>&copy; {new Date().getFullYear()} SILVERXM. Apps, websites, and Telegram bots.</p>
      </motion.div>
    </footer>
  );
}
