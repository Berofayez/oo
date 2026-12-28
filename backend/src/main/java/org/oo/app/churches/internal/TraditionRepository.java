package org.oo.app.churches.internal;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

interface TraditionRepository extends JpaRepository<Tradition, UUID> {

	List<Tradition> findAllByOrderByPositionAsc();

	Optional<Tradition> findByCode(String code);
}
