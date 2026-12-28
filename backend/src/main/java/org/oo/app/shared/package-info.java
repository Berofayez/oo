/**
 * Cross-cutting infrastructure (configuration, web, security, errors).
 * Contains no domain logic. Open so every module may use it.
 */
@ApplicationModule(type = ApplicationModule.Type.OPEN)
package org.oo.app.shared;

import org.springframework.modulith.ApplicationModule;
