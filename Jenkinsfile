pipeline {
    agent any

    stages {
        stage('Instalar Dependências') {
            steps {
                sh 'npm install'
            }
        }
        stage('Executar Testes') {
            steps {
                sh 'npm test'
            }
        }
    }
}