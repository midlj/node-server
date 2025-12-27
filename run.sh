#!/usr/bin/env bash
set -euo pipefail
COMPOSE_FILE="docker-compose.yaml"

usage() {
	echo "Usage: $0 {start|stop|status|logs|prune}"
	exit 1
}

case "${1:-}" in
	start)
		echo "Building and starting services..."
		docker compose -f "$COMPOSE_FILE" up -d --build
		echo "Services started. View logs with: $0 logs"
		;;
	stop)
		echo "Stopping and removing services, images, and volumes..."
		docker compose -f "$COMPOSE_FILE" down --rmi all --volumes --remove-orphans
		echo "Stack stopped and removed."
		;;
	status)
		docker compose -f "$COMPOSE_FILE" ps
		;;
	logs)
		docker compose -f "$COMPOSE_FILE" logs -f
		;;
	prune)
		echo "Pruning unused Docker objects (images, containers, networks)."
		docker system prune -af
		;;
	*)
		usage
		;;
esac

