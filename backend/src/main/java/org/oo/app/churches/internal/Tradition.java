package org.oo.app.churches.internal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

/** Seeded reference data; read-only from the application's point of view. */
@Entity
@Table(name = "traditions")
class Tradition {

	private static final String FALLBACK_LANGUAGE = "en";

	@Id
	private UUID id;

	@Column(nullable = false, unique = true, updatable = false)
	private String code;

	@JdbcTypeCode(SqlTypes.JSON)
	@Column(nullable = false, columnDefinition = "jsonb")
	private Map<String, String> names;

	@Column(nullable = false)
	private short position;

	protected Tradition() {
		// JPA
	}

	Tradition(UUID id, String code, Map<String, String> names, short position) {
		this.id = id;
		this.code = code;
		this.names = Map.copyOf(names);
		this.position = position;
	}

	String code() {
		return code;
	}

	short position() {
		return position;
	}

	String nameFor(Locale locale) {
		var name = names.get(locale.getLanguage());
		return name != null ? name : names.get(FALLBACK_LANGUAGE);
	}
}
