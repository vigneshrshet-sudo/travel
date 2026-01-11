#!/bin/bash

echo "🚀 Starting Kubernetes Deployment..."

# Build Docker images for Kubernetes
echo "📦 Building Docker images..."
cd ../auth-service && docker build -t auth-service:latest .
cd ../journal-service && docker build -t journal-service:latest .
cd ../user-service && docker build -t user-service:latest .
cd ../media-service && docker build -t media-service:latest .
cd ../ai-service && docker build -t ai-service:latest .

# Apply Kubernetes manifests
echo "🎯 Deploying to Kubernetes..."
cd ../k8s

kubectl apply -f secrets.yaml
kubectl apply -f mongodb.yaml
kubectl apply -f auth.yaml
kubectl apply -f journal.yaml
kubectl apply -f user.yaml
kubectl apply -f media.yaml
kubectl apply -f ai.yaml

# Apply HPA and VPA
echo "📈 Setting up Auto-scaling..."
kubectl apply -f hpa.yaml
kubectl apply -f vpa.yaml

# Apply monitoring
echo "📊 Setting up Monitoring..."
kubectl apply -f prometheus.yaml
kubectl apply -f grafana.yaml

echo "✅ Deployment completed!"
echo "🔍 Check status with: kubectl get pods"
echo "🌐 Access services with: kubectl get services"