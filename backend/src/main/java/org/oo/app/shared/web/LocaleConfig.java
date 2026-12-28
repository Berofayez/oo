package org.oo.app.shared.web;

import java.util.Locale;
import org.oo.app.shared.config.OoProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.LocaleResolver;
import org.springframework.web.servlet.i18n.AcceptHeaderLocaleResolver;

/** Resolves the request locale from Accept-Language, limited to supported languages. */
@Configuration(proxyBeanMethods = false)
class LocaleConfig {

	@Bean
	LocaleResolver localeResolver(OoProperties properties) {
		var resolver = new AcceptHeaderLocaleResolver();
		resolver.setSupportedLocales(properties.i18n().supportedLocales().stream().map(Locale::forLanguageTag).toList());
		resolver.setDefaultLocale(Locale.forLanguageTag(properties.i18n().defaultLocale()));
		return resolver;
	}
}
