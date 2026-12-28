package org.oo.app.churches.internal;

import java.util.List;
import java.util.Locale;
import org.oo.app.churches.TraditionCatalog;
import org.oo.app.churches.TraditionView;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Public reference data (requirement CHURCH-1). Localized via Accept-Language. */
@RestController
@RequestMapping("/api/v1/traditions")
class TraditionController {

	private final TraditionCatalog catalog;

	TraditionController(TraditionCatalog catalog) {
		this.catalog = catalog;
	}

	@GetMapping
	ResponseEntity<List<TraditionView>> list(Locale locale) {
		return ResponseEntity.ok()
				.cacheControl(CacheControl.maxAge(java.time.Duration.ofHours(1)).cachePublic())
				.header("Vary", "Accept-Language")
				.body(catalog.findAll(locale));
	}
}
