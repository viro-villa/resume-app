import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import type { ResumeData, ResumeConfig } from '@/types/resume';

const createStyles = (accentColor: string) =>
  StyleSheet.create({
    page: {
      padding: 36,
      fontSize: 10,
      fontFamily: 'Helvetica',
    },
    header: {
      marginBottom: 20,
    },
    name: {
      fontSize: 28,
      fontWeight: 'bold',
      letterSpacing: 1,
      marginBottom: 6,
    },
    subtitle: {
      fontSize: 10,
      color: '#666',
      marginBottom: 8,
    },
    contactRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    contactLink: {
      color: accentColor,
      marginRight: 12,
    },
    section: {
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 11,
      fontWeight: 'bold',
      marginBottom: 8,
      paddingBottom: 4,
    },
    summary: {
      lineHeight: 1.6,
      color: '#444',
    },
    experienceItem: {
      marginBottom: 12,
      paddingLeft: 12,
      borderLeftWidth: 3,
      borderLeftColor: accentColor,
    },
    expHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 2,
    },
    jobTitle: {
      fontWeight: 'bold',
      fontSize: 11,
    },
    date: {
      color: '#888',
      fontSize: 9,
    },
    company: {
      color: '#555',
      marginBottom: 4,
    },
    description: {
      lineHeight: 1.5,
    },
    educationItem: {
      marginBottom: 8,
    },
    degree: {
      fontWeight: 'bold',
    },
    school: {
      color: '#555',
    },
    skillsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    skill: {
      color: '#444',
      paddingRight: 8,
    },
    projectItem: {
      marginBottom: 8,
    },
    projectName: {
      fontWeight: 'bold',
    },
  });

interface Props {
  data: ResumeData;
  config: ResumeConfig;
}

export function ModernTemplate({ data, config }: Props) {
  const styles = createStyles(config.accentColor);
  const { personalInfo, summary, experience, education, skills, projects } = data;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{personalInfo.fullName || 'Your Name'}</Text>
          <View style={styles.contactRow}>
            {personalInfo.email && (
              <Text style={styles.contactLink}>{personalInfo.email}</Text>
            )}
            {personalInfo.phone && (
              <Text style={styles.contactLink}>{personalInfo.phone}</Text>
            )}
            {personalInfo.location && (
              <Text style={styles.contactLink}>{personalInfo.location}</Text>
            )}
            {personalInfo.website && (
              <Text style={styles.contactLink}>{personalInfo.website}</Text>
            )}
          </View>
        </View>

        {summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>PROFILE</Text>
            <Text style={styles.summary}>{summary}</Text>
          </View>
        )}

        {experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>EXPERIENCE</Text>
            {experience.map((exp) => (
              <View key={exp.id} style={styles.experienceItem}>
                <View style={styles.expHeader}>
                  <Text style={styles.jobTitle}>{exp.jobTitle || 'Role'}</Text>
                  <Text style={styles.date}>
                    {exp.startDate} — {exp.endDate}
                  </Text>
                </View>
                <Text style={styles.company}>{exp.company}</Text>
                <Text style={styles.description}>{exp.description}</Text>
              </View>
            ))}
          </View>
        )}

        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>EDUCATION</Text>
            {education.map((edu) => (
              <View key={edu.id} style={styles.educationItem}>
                <Text style={styles.degree}>{edu.degree}</Text>
                <Text style={styles.school}>
                  {edu.school} | {edu.startDate} — {edu.endDate}
                </Text>
              </View>
            ))}
          </View>
        )}

        {skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>SKILLS</Text>
            <View style={styles.skillsRow}>
              {skills.map((skill, i) => (
                <Text key={i} style={styles.skill}>
                  {skill}
                  {i < skills.length - 1 ? ' •' : ''}
                </Text>
              ))}
            </View>
          </View>
        )}

        {projects.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>PROJECTS</Text>
            {projects.map((proj) => (
              <View key={proj.id} style={styles.projectItem}>
                <Text style={styles.projectName}>{proj.name}</Text>
                <Text style={styles.description}>{proj.description}</Text>
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
}
