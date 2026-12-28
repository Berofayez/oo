package org.oo.app.shared.config;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

/**
 * Product configuration under the {@code oo.*} prefix. Validated at startup so a
 * misconfiguration fails fast instead of surfacing at runtime.
 */
@Validated
@ConfigurationProperties(prefix = "oo")
public record OoProperties(
		@Valid @NotNull Brand brand,
		@Valid @NotNull Eligibility eligibility,
		@Valid @NotNull I18n i18n) {

	public record Brand(@NotBlank String name, String tagline) {
	}

	/** Minimum age is a deliberate product decision; never below legal adulthood. */
	public record Eligibility(@Min(18) int minAge) {
	}

	public record I18n(@NotBlank String defaultLocale, @NotEmpty List<String> supportedLocales) {
	}
}
