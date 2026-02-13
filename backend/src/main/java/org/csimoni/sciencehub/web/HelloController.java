package org.csimoni.sciencehub.web;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello, World!";
    }

    @GetMapping("/api/hello")
    public Map<String, String> apiHello() {
        return Map.of("message", "Hello from Spring Boot API!");
    }
}

