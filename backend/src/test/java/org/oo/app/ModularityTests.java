package org.oo.app;

import org.junit.jupiter.api.Test;
import org.springframework.modulith.core.ApplicationModules;

/** Fails the build if any module reaches into another module's internals (ADR-0001). */
class ModularityTests {

	private final ApplicationModules modules = ApplicationModules.of(OoBackendApplication.class);

	@Test
	void modulesRespectBoundaries() {
		modules.verify();
	}
}
