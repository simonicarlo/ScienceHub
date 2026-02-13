package org.csimoni.sciencehub.error;

import jakarta.servlet.RequestDispatcher;
import jakarta.servlet.http.HttpServletRequest;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.boot.webmvc.error.ErrorController;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CustomErrorController implements ErrorController {

    @RequestMapping(value = "/error", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> handleErrorHtml(HttpServletRequest request) {
        HttpStatus status = resolveStatus(request);
        Map<String, Object> body = buildPayload(request, status);

        String html = buildHtml(body);
        return ResponseEntity.status(status).contentType(MediaType.TEXT_HTML).body(html);
    }

    @RequestMapping(value = "/error", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> handleErrorJson(HttpServletRequest request) {
        HttpStatus status = resolveStatus(request);
        Map<String, Object> body = buildPayload(request, status);
        return ResponseEntity.status(status).body(body);
    }

    private Map<String, Object> buildPayload(HttpServletRequest request, HttpStatus status) {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("timestamp", Instant.now().toString());
        body.put("status", status.value());
        body.put("error", status.getReasonPhrase());
        body.put("message", resolveMessage(request));
        body.put("path", resolvePath(request));
        return body;
    }

    private String resolveMessage(HttpServletRequest request) {
        Object message = request.getAttribute(RequestDispatcher.ERROR_MESSAGE);
        return message != null ? message.toString() : "Unexpected error";
    }

    private String resolvePath(HttpServletRequest request) {
        Object path = request.getAttribute(RequestDispatcher.ERROR_REQUEST_URI);
        return path != null ? path.toString() : request.getRequestURI();
    }

    private HttpStatus resolveStatus(HttpServletRequest request) {
        Object statusCode = request.getAttribute(RequestDispatcher.ERROR_STATUS_CODE);
        if (statusCode instanceof Integer code) {
            HttpStatus resolved = HttpStatus.resolve(code);
            return resolved != null ? resolved : HttpStatus.INTERNAL_SERVER_ERROR;
        }
        return HttpStatus.INTERNAL_SERVER_ERROR;
    }

    private String buildHtml(Map<String, Object> body) {
        String template = readTemplate();
        return template
                .replace("{{status}}", escapeHtml(String.valueOf(body.get("status"))))
                .replace("{{error}}", escapeHtml(String.valueOf(body.get("error"))))
                .replace("{{message}}", escapeHtml(String.valueOf(body.get("message"))))
                .replace("{{path}}", escapeHtml(String.valueOf(body.get("path"))))
                .replace("{{timestamp}}", escapeHtml(String.valueOf(body.get("timestamp"))));
    }

    private String readTemplate() {
        ClassPathResource resource = new ClassPathResource("static/error.html");
        try {
            byte[] bytes = resource.getInputStream().readAllBytes();
            return new String(bytes, StandardCharsets.UTF_8);
        } catch (IOException ex) {
            return fallbackTemplate();
        }
    }

    private String fallbackTemplate() {
        return """
                <!doctype html>
                <html lang=\"en\">
                  <head>
                    <meta charset=\"utf-8\">
                    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">
                    <title>Science Hub - Error</title>
                  </head>
                  <body>
                    <h1>Science Hub - Error</h1>
                    <p>Status: {{status}} - {{error}}</p>
                    <p>Message: {{message}}</p>
                    <p>Path: {{path}}</p>
                    <p>{{timestamp}}</p>
                  </body>
                </html>
                """;
    }

    private String escapeHtml(String value) {
        return value
                .replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("\"", "&quot;")
                .replace("'", "&#39;");
    }
}
