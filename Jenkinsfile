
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

        stage('Deploy Backend to Render') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'render-backend-hook',
                        variable: 'RENDER_BACKEND_HOOK'
                    )
                ]) {
                    bat '''
                        @echo off
                        curl.exe --fail --silent --show-error --output NUL -X POST "%RENDER_BACKEND_HOOK%"
                    '''
                }
            }
        }

        stage('Deploy Frontend to Render') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'render-frontend-hook',
                        variable: 'RENDER_FRONTEND_HOOK'
                    )
                ]) {
                    bat '''
                        @echo off
                        curl.exe --fail --silent --show-error --output NUL -X POST "%RENDER_FRONTEND_HOOK%"
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Local deployment completed and Render deployments triggered successfully!'
        }

        failure {
            echo 'Pipeline failed. Check console output.'
        }
    }
}
