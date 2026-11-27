pipeline {
    agent any

    environment {
        APP_DIR = "/home/ubuntu/express-frontend"
        PM2_APP_NAME = "express-app"
    }

    stages {
        stage('Pull Latest Code') {
            steps {
                sh """
                    sudo -u ubuntu git -C ${APP_DIR} pull origin main
                """
            }
        }

        stage('Install Dependencies') {
            steps {
                sh """
                    sudo -u ubuntu bash -c '
                        cd ${APP_DIR}
                        npm install
                    '
                """
            }
        }

        stage('Restart Frontend Service') {
            steps {
                sh """
                    sudo -u ubuntu pm2 restart ${PM2_APP_NAME}
                """
            }
        }
    }
}
