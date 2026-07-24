plugins {
    id("java")
    id("io.freefair.lombok") version "9.5.0"
}

group = "org.example"
version = "unspecified"

repositories {
    mavenCentral()
}

val restEasyVersion = "7.0.2.Final"
val hibernateVersion = "7.4.1.Final"
val deltaSpikeVersion = "2.0.1"

dependencies {
    //JPA
    implementation("org.hibernate.orm:hibernate-core:${hibernateVersion}")
    implementation("org.postgresql:postgresql:42.7.11")
    implementation("org.apache.deltaspike.modules:deltaspike-data-module-api:${deltaSpikeVersion}")
    implementation("org.apache.deltaspike.modules:deltaspike-data-module-impl:${deltaSpikeVersion}")
    implementation("org.apache.deltaspike.modules:deltaspike-jpa-module-api:${deltaSpikeVersion}")
    implementation("org.apache.deltaspike.modules:deltaspike-jpa-module-impl:${deltaSpikeVersion}")

    //REST
    implementation("org.jboss.resteasy:resteasy-core:${restEasyVersion}")
    implementation("org.jboss.resteasy:resteasy-undertow-cdi:${restEasyVersion}")
    implementation("org.jboss.resteasy:resteasy-json-binding-provider:${restEasyVersion}")
}

tasks.withType<JavaCompile> {
    options.release.set(21)
}

tasks.jar {
    manifest {
        attributes["Main-Class"] = "com.programacion.web.RestPostMain"
    }
}

sourceSets {
    main {
        output.setResourcesDir(
            file("${buildDir}/classes/java/main")
        )
    }
}
