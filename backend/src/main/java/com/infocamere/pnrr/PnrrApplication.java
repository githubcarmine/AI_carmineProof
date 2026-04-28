package com.infocamere.pnrr;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class PnrrApplication {
    public static void main(String[] args) {
        SpringApplication.run(PnrrApplication.class, args);
    }
}
