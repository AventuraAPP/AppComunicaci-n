# ORIÓN Radio · Versión 0.2.2

© 2026 Roy Brenes Navarro · Creador de ORIÓN Radio. Código abierto bajo licencia MIT. Conservá el aviso de autoría y la licencia al redistribuir.

12 caras disponibles para todos. Militares: Ranger, Duna y Naval. Juveniles: Neón, Sakura y Skate.

## Qué está listo

Radio de prueba para grupos privados de dos a seis adultos de confianza. Cada sala funciona en una sola instancia de Node.js. La interfaz y el retransmisor se sirven desde el mismo origen. No hay servidor público activo incluido en el ZIP. Una vez publicado, la computadora del creador no necesita quedarse encendida.

- **Prueba en Windows.** Descomprimí el paquete, instalá Node.js 24 si hace falta y abrí Iniciar.cmd. Creá una sala y copiá el enlace en otra ventana privada de la misma PC. Esa dirección solo funciona localmente. Usá auriculares.
- **Prueba desde internet.** Con el servicio desplegado, abrí la URL HTTPS en el primer celular. Elegí Familia o Amigos, tu apodo y la clave privada del anfitrión. Generá una invitación por persona y compartila por un medio de confianza. Cada enlace permite un ingreso, vence en diez minutos y reemplaza el anterior. El invitado solo ingresa su apodo. Para instalar la vista web, usá la opción del navegador para agregar a la pantalla de inicio.
- **Hablar.** Mantené pulsado hasta que aparezca «Al aire». Concedé permiso para el micrófono. Si el permiso interrumpe el gesto, repetí la pulsación. Soltá para escuchar. Si no hay sonido tocá Activar audio. Los turnos duran hasta 45 segundos. El anfitrión cierra la sala al salir. Si alguien pierde la sesión, generá un enlace nuevo. Cada sala dura hasta dos horas.

## Publicación

El repositorio debe contener los archivos descomprimidos en su raíz, incluido render.yaml. No subás contraseñas ni enlaces de invitación. Para publicar con Render, conectá el repositorio privado y usá el Blueprint incluido. Definí RADIO_CODE en el servicio mediante un valor aleatorio de al menos 16 caracteres, reservado al administrador. La configuración solicita una instancia gratuita. Revisá disponibilidad, suspensión por inactividad y límites de tráfico antes de usarla. Si no está disponible, no aceptés cargos automáticamente.

Como alternativa, desplegá el Dockerfile en un alojamiento para Node con HTTPS. Configurá HOST=0.0.0.0, PORT según el servicio y RADIO_CODE por secreto. Usá una sola instancia sin caché de API. No expongás el puerto HTTP directo. El endpoint GET /health debe responder con {"ok":true}. La instancia conserva sesiones en memoria y reiniciarla cierra las salas. No es un servicio de disponibilidad garantizada.

## Clientes móviles

La carpeta movil contiene contenedores nativos de la interfaz web, sin binarios ni credenciales. Ambos apuntan inicialmente a radio.invalid para impedir conexiones accidentales. Una vez publicado, ejecutá desde la raíz del proyecto el comando siguiente con tu propio dominio.

```
node movil/configurar.mjs https://DOMINIO-DEL-RADIO
```

- Android requiere Android Studio, SDK 35, JDK 17 y Gradle 8.11.1 compatible con AGP 8.9.2. Abrí movil/android e indicá una distribución de Gradle instalada. Compilá assembleDebug y probá en el teléfono. Para distribución hace falta firma propia.
- iPhone requiere una Mac, Xcode y XcodeGen. En movil/ios ejecutá xcodegen generate y abrí OrionRadio.xcodeproj. Seleccioná el equipo de firma y probá en un dispositivo físico.
- Usá «Abrir invitación» para pegar el enlace privado del mismo servidor. La pantalla se intenta mantener activa mientras se usa el radio. En segundo plano se detiene la transmisión. La recepción con pantalla bloqueada y los botones del sistema requieren trabajo nativo adicional.

## Verificación

Con Node.js 24 ejecutá node test.mjs. Se verificaron archivos, clave del anfitrión, invitados de un solo uso, límite de seis clientes, recepción por los otros cinco, aislamiento de salas, rechazo de audio sin turno y duplicados, 30 disputas entre seis clientes, vencimiento del turno sin renovación y cierre.

En Edge para Windows se verificó la transmisión en ambos sentidos con micrófonos sintéticos en dos clientes locales. En cada turno se descifraron y programaron 18 fragmentos de audio mientras el emisor seguía al aire. No se midió claridad del sonido en altavoces físicos. Faltan pruebas de despliegue, Android, iPhone, llamadas entrantes y Wi-Fi frente a datos móviles. En dos teléfonos, probá 30 turnos alternados con el Wi-Fi desactivado en uno. Confirmá que la voz se escucha antes de soltar, medí latencia y verificá que no se reabre el micrófono tras un corte.

## Límites de la prueba

La voz se retransmite por solicitudes HTTPS en bloques PCM de 120 ms, mono a 16 kHz, con más consumo que Opus. Cada bloque se cifra en el cliente con AES-GCM y una clave compartida incluida en el fragmento del enlace. El servidor recibe metadatos de sala y apodos, y mantiene solo una cola temporal de bloques cifrados. No hay grabación persistente de voz en la aplicación. No compartás los enlaces públicamente. Una persona que tiene el enlace puede copiar la clave. Para cambiarla hay que crear otra sala. La identidad de los invitados no se verifica y el alojamiento controla el código web servido. No se ha realizado una auditoría de seguridad.

Faltan aprobación individual por el anfitrión, moderación y controles para menores, cuentas persistentes, alta disponibilidad y validación en redes internacionales. No usar como canal de emergencia ni con información sensible. Las funciones futuras de cámara, mensajería e IA no se incluyen en esta prueba de radio.
