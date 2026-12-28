package org.oo.app;

import org.springframework.boot.SpringApplication;

public class TestOoBackendApplication {

	public static void main(String[] args) {
		SpringApplication.from(OoBackendApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
