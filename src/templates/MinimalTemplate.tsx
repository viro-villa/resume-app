import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import type { ResumeData, ResumeConfig } from '@/types/resume';

const createStyles = (accentColor: string) =>
  StyleSheet.create({
    page: {
      padding: 48,
      fontSize: 10,
      fontFamily: 'Helvetica',
    },
    header: {
      textAlign: 'center',
      marginBottom: 24,
    },
    name: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 8,
    },
    contact: {
      flexDirection: 'row',
      justifyContent: 'center',
      flexWrap: 'wrap',
    },
    contactText: {
      color: '#555',
      fontSize: 9,
    },
    section: {
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 10,
      fontWeight: 'bold',
      marginBottom: 8,
      color: accentColor || '#000',
    },
    divider: {
      height: 1,
      backgroundColor: '#e0e0e0',
      marginBottom: 8,
    },
    summary: {
      lineHeight: 1.5,
      color: '#333',
    },
    experienceItem: {
      marginBottom: 12,
    },
    jobTitle: {
      fontWeight: 'bold',
      fontSize: 10,
    },
    meta: {
      color: '#666',
      fontSize: 9,
      marginBottom: 4,
    },
    description: {
      lineHeight: 1.4,
    },
    educationItem: {
      marginBottom: 8,
    },
    skills: {
      lineHeight: 1.6,
      color: '#444',
    },
    projectItem: {
      marginBottom: 8,
    },
  });

interface Props {
  data: ResumeData;
  config: ResumeConfig;
}

export function MinimalTemplate({ data, config }: Props) {
  const styles = createStyles(config.accentColor); // accentColor used for future theming
  const { personalInfo, summary, experience, education, skills, projects } = data;

  const contactItems = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
  ].filter(Boolean);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{personalInfo.fullName || 'Your Name'}</Text>
          <View style={styles.contact}>
            {contactItems.map((item, i) => (
              <Text key={i} style={styles.contactText}>
                {item}
              </Text>
            ))}
          </View>
        </View>

        {summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Summary</Text>
            <View style={styles.divider} />
            <Text style={styles.summary}>{summary}</Text>
          </View>
        )}

        {experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience</Text>
            <View style={styles.divider} />
            {experience.map((exp) => (
              <View key={exp.id} style={styles.experienceItem}>
                <Text style={styles.jobTitle}>{exp.jobTitle}</Text>
                <Text style={styles.meta}>
                  {exp.company} | {exp.startDate} — {exp.endDate}
                </Text>
                <Text style={styles.description}>{exp.description}</Text>
              </View>
            ))}
          </View>
        )}

        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            <View style={styles.divider} />
            {education.map((edu) => (
              <View key={edu.id} style={styles.educationItem}>
                <Text style={styles.jobTitle}>{edu.degree}</Text>
                <Text style={styles.meta}>
                  {edu.school} • {edu.startDate} — {edu.endDate}
                </Text>
              </View>
            ))}
          </View>
        )}

        {skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.divider} />
            <Text style={styles.skills}>{skills.join(' · ')}</Text>
          </View>
        )}

        {projects.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Projects</Text>
            <View style={styles.divider} />
            {projects.map((proj) => (
              <View key={proj.id} style={styles.projectItem}>
                <Text style={styles.jobTitle}>{proj.name}</Text>
                <Text style={styles.description}>{proj.description}</Text>
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
}
