package org.csimoni.sciencehub.health;

import java.util.Map;
import org.springframework.boot.health.contributor.Health;
import org.springframework.boot.health.contributor.HealthIndicator;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Component;

@Component
public class AppHealthIndicator implements HealthIndicator {

    private final Environment environment;

    public AppHealthIndicator(Environment environment) {
        this.environment = environment;
    }

    @Override
    public Health health() {
        String appName = environment.getProperty("spring.application.name", "ScienceHub");
        String[] profiles = environment.getActiveProfiles();

        return Health.up()
                .withDetail("application", appName)
                .withDetail("profiles", profiles.length == 0 ? new String[] {"default"} : profiles)
                .withDetail("links", Map.of(
                        "host", environment.getProperty("app.links.host"),
                        "docs", environment.getProperty("app.links.docs"),
                        "status", environment.getProperty("app.links.status")
                ))
                .build();
    }
}
