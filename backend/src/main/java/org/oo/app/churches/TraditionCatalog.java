package org.oo.app.churches;

import java.util.List;
import java.util.Locale;
import java.util.Optional;

/** Public API of the churches module for reading the tradition reference list. */
public interface TraditionCatalog {

	List<TraditionView> findAll(Locale locale);

	Optional<TraditionView> findByCode(String code, Locale locale);
}
