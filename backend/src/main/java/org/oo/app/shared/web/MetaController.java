package org.oo.app.shared.web;

import java.util.List;
import org.oo.app.shared.config.OoProperties;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Public, non-sensitive configuration the mobile app needs before sign-in. */
@RestController
@RequestMapping("/api/v1/meta")
class MetaController {

	private final OoProperties properties;

	MetaController(OoProperties properties) {
		this.properties = properties;
	}

	@GetMapping
	MetaResponse meta() {
		return new MetaResponse(
				properties.brand().name(),
				properties.eligibility().minAge(),
				properties.i18n().supportedLocales());
	}

	record MetaResponse(String brandName, int minAge, List<String> supportedLocales) {
	}
}
