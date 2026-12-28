package org.oo.app.churches.internal;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import org.junit.jupiter.api.Test;

class TraditionTest {

	private final Tradition coptic = new Tradition(UUID.randomUUID(), "COPTIC",
			Map.of("en", "Coptic Orthodox Church", "ar", "الكنيسة القبطية الأرثوذكسية"), (short) 1);

	@Test
	void returnsNameInRequestedLanguage() {
		assertThat(coptic.nameFor(Locale.forLanguageTag("ar"))).isEqualTo("الكنيسة القبطية الأرثوذكسية");
	}

	@Test
	void matchesOnLanguageIgnoringRegion() {
		assertThat(coptic.nameFor(Locale.forLanguageTag("ar-EG"))).isEqualTo("الكنيسة القبطية الأرثوذكسية");
	}

	@Test
	void fallsBackToEnglishForUntranslatedLanguage() {
		assertThat(coptic.nameFor(Locale.forLanguageTag("am"))).isEqualTo("Coptic Orthodox Church");
	}
}
