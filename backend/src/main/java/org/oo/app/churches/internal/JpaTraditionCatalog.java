package org.oo.app.churches.internal;

import java.util.List;
import java.util.Locale;
import java.util.Optional;
import org.oo.app.churches.TraditionCatalog;
import org.oo.app.churches.TraditionView;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
class JpaTraditionCatalog implements TraditionCatalog {

	private final TraditionRepository repository;

	JpaTraditionCatalog(TraditionRepository repository) {
		this.repository = repository;
	}

	@Override
	public List<TraditionView> findAll(Locale locale) {
		return repository.findAllByOrderByPositionAsc().stream().map(t -> toView(t, locale)).toList();
	}

	@Override
	public Optional<TraditionView> findByCode(String code, Locale locale) {
		return repository.findByCode(code).map(t -> toView(t, locale));
	}

	private static TraditionView toView(Tradition tradition, Locale locale) {
		return new TraditionView(tradition.code(), tradition.nameFor(locale));
	}
}
