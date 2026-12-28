package org.oo.app;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class OoBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(OoBackendApplication.class, args);
	}

}
