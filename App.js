import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Linking } from 'react-native';
import { Card, Button } from 'react-native-paper';

const Portfolio = () => {
  const openLink = (url) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container}>
     
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://avatars.githubusercontent.com/u/181237833?s=96&v=4' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Giulia de Almeida Oliveira</Text>
        <Text style={styles.bio}>Aluna do 2º ano no curso de desenvolvimento de sistemas</Text>
        <View style={styles.divider} />
      </View>

      {/* Sobre Mim */}
      <Card style={[styles.card, styles.elevation]}>
        <Card.Title title="EU :3" titleStyle={styles.cardTitle} />
        <Card.Content>
          <Image
            source={{ uri: 'https://i.pinimg.com/736x/f5/b9/21/f5b921231a91175acf1d04fdde4298e5.jpg' }}
            style={styles.retangulo}
          />
          <Text style={styles.cardText}>
            Olá! Meu nome é Giulia, tenho 16 anos e gosto muito do meu curso e de aprender coisas novas nas matérias tecnológicas. Minha favorita é Banco de Dados.
          </Text>
        </Card.Content>
      </Card>

      {/* Projetos */}
      <Card style={[styles.card, styles.elevation]}>
        <Card.Title title="Meus Projetos" titleStyle={styles.cardTitle} />
        <Card.Content>
          <View style={styles.projectCard}>
            <Text style={styles.projectTitle}>Site HML</Text>
            <Text style={styles.projectDescription}>Projeto criado para o evento do Hackathon.</Text>
            <Button 
              mode="contained" 
              onPress={() => openLink('https://github.com/liajapa/hmlsite1.git')}
              style={styles.button}
              labelStyle={styles.buttonLabel}
            >
              Ver no GitHub
            </Button>
          </View>

          <View style={styles.projectCard}>
            <Text style={styles.projectTitle}>Recuperação DS</Text>
            <Text style={styles.projectDescription}>Jogo para recuperação</Text>
            <Button 
              mode="contained" 
              onPress={() => openLink('https://github.com/liajapa/jogorecuperacao.git')}
              style={styles.button}
              labelStyle={styles.buttonLabel}
            >
              Ver no GitHub
            </Button>
          </View>
        </Card.Content>
      </Card>

    
      <Card style={[styles.card, styles.elevation]}>
        <Card.Title title="Contato" titleStyle={styles.cardTitle} />
        <Card.Content style={styles.contactContent}>
          <Button 
            mode="outlined" 
            onPress={() => openLink('mailto:giulia.oliveira68@etec.sp.gov.br')}
            style={styles.outlinedButton}
            labelStyle={styles.outlinedButtonLabel}
          >
            E-mail institucional
          </Button>
          
          <Button 
            mode="outlined" 
            onPress={() => openLink('https://www.instagram.com/liaolliv_?igsh=MWVwaWU0cTE0Z2cxaQ==')}
            style={styles.outlinedButton}
            labelStyle={styles.outlinedButtonLabel}
          >
            Instagram
          </Button>
          
          <Button 
            mode="outlined" 
            onPress={() => openLink('https://github.com/liajapa')}
            style={styles.outlinedButton}
            labelStyle={styles.outlinedButtonLabel}
          >
            GitHub
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDE7F6',
    padding: 15,
  },
  header: {
    alignItems: 'center',
    marginVertical: 20,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#D1C4E9',
  },
  retangulo: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#5E35B1',
    marginBottom: 5,
  },
  bio: {
    fontSize: 16,
    color: '#616161',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  divider: {
    height: 2,
    width: '40%',
    backgroundColor: '#D1C4E9',
    marginVertical: 20,
  },
  card: {
    marginBottom: 25,
    borderRadius: 15,
    backgroundColor: '#F3E5F5',
  },
  elevation: {
    shadowColor: '#7E57C2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  cardTitle: {
    color: '#5E35B1',
    fontWeight: 'bold',
  },
  cardText: {
    fontSize: 15,
    color: '#424242',
    lineHeight: 22,
    marginTop: 10,
  },
  projectCard: {
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EDE7F6',
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5E35B1',
    marginBottom: 5,
  },
  projectDescription: {
    fontSize: 14,
    color: '#616161',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#7E57C2',
    borderRadius: 8,
    paddingVertical: 5,
    marginTop: 8,
  },
  buttonLabel: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  outlinedButton: {
    borderColor: '#7E57C2',
    borderRadius: 8,
    borderWidth: 1.5,
    marginBottom: 10,
  },
  outlinedButtonLabel: {
    color: '#7E57C2',
    fontWeight: 'bold',
    fontSize: 14,
  },
  contactContent: {
    paddingVertical: 5,
  },
});

export default Portfolio;