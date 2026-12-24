const config = {
  title: "Nguyễn Tuấn Hưng | Software Engineering Student",
  description: {
    long: "Nguyễn Tuấn Hưng, a Software Engineering student at VNUK in Da Nang, Vietnam. Third Prize at InTE – VNUK 2026–2027 with UniWork Safe. Other projects: SignLingo AI and FocuSpace.",
    short: "Software Engineering student at VNUK, Da Nang. Projects you can open and try.",
  },
  keywords: ["Nguyễn Tuấn Hưng", "portfolio", "Software Engineering", "VNUK", "SignLingo", "FocuSpace", "UniWork Safe", "React", "TypeScript"],
  author: "Nguyễn Tuấn Hưng",
  tagline: "Software Engineering student at VNUK, Da Nang",
  award: "Third Prize, InTE – VNUK 2026–2027",
  email: "hungba253@gmail.com",
  site: "https://nyanta-dotcom.github.io",
  get ogImg() {
    return this.site + "/assets/seo/og-image.jpg";
  },
  template: "https://github.com/Naresh-Khatri/3d-portfolio",
  social: {
    github: "https://github.com/Nyanta-dotcom",
    linkedin: "https://www.linkedin.com/in/hung-nguyen-0b4410453/",
    facebook: "https://www.facebook.com/nguyen.hung.932128",
  },
};
export { config };
