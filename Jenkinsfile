
pipeline {
    agent any

    triggers {
    pollSCM('H/1 * * * *')
            }

     environment {
        ENV = 'QA'
        QA_BASE_URL = 'https://rahulshettyacademy.com/client/#/auth/login'
       
        }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

       stage('Run Playwright Tests') {
    steps {
        withCredentials([usernamePassword(
            credentialsId: 'app-login',
            usernameVariable: 'APP_USERNAME',
            passwordVariable: 'APP_PASSWORD'
        )]) {
            bat 'npx playwright test'
        }
    }
}
    }

    post {
    always {
        archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true

        publishHTML(target: [
            reportDir: 'playwright-report',
            reportFiles: 'index.html',
            reportName: 'Playwright HTML Report',
            keepAll: true,
            alwaysLinkToLastBuild: true,
            allowMissing: true
        ])
    }
}
}
