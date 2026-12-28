package org.oo.app;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.test.web.servlet.MockMvc;

/**
 * Boots the full application against a real PostgreSQL (Testcontainers), applying the
 * Flyway migrations, and exercises the public endpoints and the security baseline.
 */
@SpringBootTest
@AutoConfigureMockMvc
@Import(TestcontainersConfiguration.class)
class PublicApiIntegrationTests {

	@Autowired
	MockMvc mvc;

	@Test
	void healthIsPublic() throws Exception {
		mvc.perform(get("/actuator/health"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.status").value("UP"));
	}

	@Test
	void metaExposesConfiguredBrandAndEligibility() throws Exception {
		mvc.perform(get("/api/v1/meta"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.brandName").value("oo"))
				.andExpect(jsonPath("$.minAge").value(18))
				.andExpect(jsonPath("$.supportedLocales", hasSize(2)));
	}

	@Test
	void traditionsAreSeededInOrderAndLocalizedInEnglishByDefault() throws Exception {
		mvc.perform(get("/api/v1/traditions"))
				.andExpect(status().isOk())
				.andExpect(header().string("Vary", "Accept-Language"))
				.andExpect(jsonPath("$", hasSize(6)))
				.andExpect(jsonPath("$[0].code").value("COPTIC"))
				.andExpect(jsonPath("$[0].name").value("Coptic Orthodox Church"))
				.andExpect(jsonPath("$[5].code").value("MALANKARA"));
	}

	@Test
	void traditionsAreLocalizedInArabic() throws Exception {
		mvc.perform(get("/api/v1/traditions").header("Accept-Language", "ar"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[2].code").value("ARMENIAN"))
				.andExpect(jsonPath("$[2].name").value("الكنيسة الأرمنية الرسولية"));
	}

	@Test
	void unsupportedLanguageFallsBackToEnglish() throws Exception {
		mvc.perform(get("/api/v1/traditions").header("Accept-Language", "fr"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[0].name").value("Coptic Orthodox Church"));
	}

	@Test
	void everythingElseRequiresAuthentication() throws Exception {
		mvc.perform(get("/api/v1/profiles/me"))
				.andExpect(status().isUnauthorized());
	}
}
