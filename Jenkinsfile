pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    triggers {
        pollSCM('H/2 * * * *')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Docker') {
            steps {
                bat 'docker --version'
                bat 'docker compose version'
                bat 'docker info'
            }
        }

        stage('Build Docker Images') {
            steps {
                bat 'docker compose -p mern-to-do-list-application build'
            }
        }

        stage('Deploy Application') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'mongodb-atlas-url',
                        variable: 'DB_URL'
                    )
                ]) {
                    bat '''
                        @echo off
                        docker compose -p mern-to-do-list-application -f docker-compose.yml -f docker-compose.ci.yml up -d --no-build
                    '''
                }
            }
        }

        stage('Verify Containers') {
            steps {
                bat 'docker compose -p mern-to-do-list-application ps'
            }
        }
    }

    post {
        success {
            echo 'Deployment completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check console output.'
        }
    }
}