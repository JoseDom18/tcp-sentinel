#!/bin/bash
echo "Vigilando cambios en la carpeta src/..."
# Guardamos el timestamp actual
LAST_COMPILE=$(date +%s)

while sleep 2; do
  # Buscamos el archivo .java modificado más recientemente
  LATEST_MOD=$(find src -name "*.java" -printf "%T@\n" | sort -n | tail -1 | cut -d. -f1)
  
  if [ -n "$LATEST_MOD" ] && [ "$LATEST_MOD" -gt "$LAST_COMPILE" ]; then
    echo -e "\n[$(date +%H:%M:%S)] Archivo guardado. Compilando..."
    mvn compile
    LAST_COMPILE=$(date +%s)
    echo "Esperando nuevos cambios..."
  fi
done
