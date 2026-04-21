package com.example;

import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        CamionDeReparto camion = new CamionDeReparto("CAM-001", 80, 1500, true);
        BuqueCarga buque = new BuqueCarga("BUQ-001", 90, 50000, 50);

        camion.setCombustible(-20);
        System.out.println("Combustible actual con getCombustible(): " + camion.getCombustible());

        camion.setCombustible(80);

        ArrayList<Transporte> flota = new ArrayList<>();
        flota.add(camion);
        flota.add(buque);

        for (Transporte transporte : flota) {
            transporte.viajar(100);
        }

        System.out.println("Combustible del camion despues de viajar 100km: " + camion.getCombustible());
        System.out.println("Combustible del buque despues de viajar 100km: " + buque.getCombustible());
        buque.mostrarDatos();
        buque.atracarEnPuerto();
    }
}
