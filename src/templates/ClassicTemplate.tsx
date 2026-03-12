import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from '@react-pdf/renderer';
import type { ResumeData, ResumeConfig } from '@/types/resume';

const createStyles = (accentColor: string) =>
  StyleSheet.create({
    page: {
      padding: 40,
      fontSize: 10,
      fontFamily: 'Helvetica',
    },
    header: {
      borderBottomWidth: 2,
      borderBottomColor: accentColor,
      paddingBottom: 8,
      marginBottom: 12,
    },
    name: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 4,
    },
    contact: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    contactItem: {
      color: '#555',
    },
    sectionTitle: {
      fontSize: 12,
      fontWeight: 'bold',
      color: accentColor,
      marginBottom: 6,
      textTransform: 'uppercase',
    },
    section: {
      marginBottom: 12,
    },
    summary: {
      lineHeight: 1.5,
      color: '#333',
    },
    experienceItem: {
      marginBottom: 10,
    },
    experienceHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 2,
    },
    jobTitle: {
      fontWeight: 'bold',
      fontSize: 11,
    },
    dateRange: {
      color: '#666',
      fontSize: 9,
    },
    company: {
      color: '#555',
      marginBottom: 4,
    },
    description: {
      lineHeight: 1.4,
      color: '#333',
    },
    educationItem: {
      marginBottom: 8,
    },
    degree: {
      fontWeight: 'bold',
      fontSize: 11,
    },
    school: {
      color: '#555',
    },
    skills: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    skillTag: {
      backgroundColor: '#f0f0f0',
      paddingVertical: 2,
      paddingHorizontal: 6,
      borderRadius: 4,
      marginRight: 4,
      marginBottom: 4,
    },
    projectItem: {
      marginBottom: 8,
    },
    projectName: {
      fontWeight: 'bold',
      fontSize: 11,
    },
  });

interface Props {
  data: ResumeData;
  config: ResumeConfig;
}

export function ClassicTemplate({ data, config }: Props) {
  const styles = createStyles(config.accentColor);
  const { personalInfo, summary, experience, education, skills, projects } = data;

  const contactItems = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.website,
    personalInfo.linkedin,
  ].filter(Boolean);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{personalInfo.fullName || 'Your Name'}</Text>
          <Text style={styles.contactItem}>
            {contactItems.join(' • ')}
          </Text>
        </View>

        {summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Summary</Text>
            <Text style={styles.summary}>{summary}</Text>
          </View>
        )}

        {experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience</Text>
            {experience.map((exp) => (
              <View key={exp.id} style={styles.experienceItem}>
                <View style={styles.experienceHeader}>
                  <Text style={styles.jobTitle}>{exp.jobTitle || 'Job Title'}</Text>
                  <Text style={styles.dateRange}>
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
            <Text style={styles.sectionTitle}>Education</Text>
            {education.map((edu) => (
              <View key={edu.id} style={styles.educationItem}>
                <Text style={styles.degree}>{edu.degree}</Text>
                <Text style={styles.school}>{edu.school} • {edu.startDate} — {edu.endDate}</Text>
                {edu.description && (
                  <Text style={styles.description}>{edu.description}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.skills}>
              {skills.map((skill, i) => (
                <Text key={i} style={styles.skillTag}>
                  {skill}
                </Text>
              ))}
            </View>
          </View>
        )}

        {projects.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Projects</Text>
            {projects.map((proj) => (
              <View key={proj.id} style={styles.projectItem}>
                <Text style={styles.projectName}>
                  {proj.name}
                  {proj.url ? ` — ${proj.url}` : ''}
                </Text>
                <Text style={styles.description}>{proj.description}</Text>
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
}
