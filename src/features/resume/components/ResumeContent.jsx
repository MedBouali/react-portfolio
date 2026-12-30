import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import {
  ResumeSection,
  ExperienceItem,
  EducationItem,
  LanguagesList,
  CertificationsList,
  SkillsList,
  EXPERIENCE,
  EDUCATION,
  LANGUAGES,
  SKILLS,
  CERTIFICATIONS,
} from "@/features/resume";

import { CardSection, Button } from "@/components/ui";

function ResumeContent() {
  const { t } = useTranslation();
  const { lang } = useParams();

  const translatedExperience = EXPERIENCE.map((item, index) => ({
    ...item,
    role: t(`resume.experience.${index}.role`),
    highlights: t(`resume.experience.${index}.highlights`, {
      returnObjects: true,
    }),
  }));

  const translatedEducation = EDUCATION.map((item) => ({
    ...item,
    degree: t("resume.education.degree"),
    location: t(`resume.education.location`, item.location),
  }));

  const translatedSkills = SKILLS.map((group) => ({
    ...group,
    category: t(`resume.skills.categories.${group.category}`),
  }));

  const translatedLanguages = LANGUAGES.map((item) => ({
    ...item,
    name: t(`resume.languages.names.${item.name}`),
    level: t(`resume.languages.levels.${item.level}`),
  }));

  const resumeUrl =
    lang === "fr" ? "/bouali-mohammed-cv.pdf" : "/mohammed-bouali-resume.pdf";

  return (
    <>
      <div className="flex justify-center mb-8">
        <a href={resumeUrl} download>
          <Button size="sm">{t("resume.download")}</Button>
        </a>
      </div>

      <CardSection className="flex flex-col gap-12 md:flex-row md:gap-16">
        <div className="flex-1 space-y-10">
          <ResumeSection title={t("resume.sections.experience")}>
            {translatedExperience.map((item, i) => (
              <ExperienceItem key={i} item={item} />
            ))}
          </ResumeSection>
        </div>

        <div className="hidden md:block w-[0.05rem] my-5 bg-secondary/30" />

        <div className="flex-1 space-y-10">
          <ResumeSection title={t("resume.sections.education")}>
            {translatedEducation.map((education, i) => (
              <EducationItem key={i} education={education} />
            ))}
          </ResumeSection>

          <ResumeSection title={t("resume.sections.skills")}>
            <SkillsList skills={translatedSkills} />
          </ResumeSection>

          <ResumeSection title={t("resume.sections.languages")}>
            <LanguagesList languages={translatedLanguages} />
          </ResumeSection>

          <ResumeSection title={t("resume.sections.certifications")}>
            <CertificationsList certifications={CERTIFICATIONS} />
          </ResumeSection>
        </div>
      </CardSection>
    </>
  );
}

export default ResumeContent;
