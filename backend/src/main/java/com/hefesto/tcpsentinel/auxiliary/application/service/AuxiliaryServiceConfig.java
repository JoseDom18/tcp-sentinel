package com.hefesto.tcpsentinel.auxiliary.application.service;

import com.hefesto.tcpsentinel.auxiliary.application.port.out.CheckAuxiliaryNameUniquePort;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.CheckAuxiliaryNameUniqueForUpdatePort;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.LoadAuxiliariesPort;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.LoadAuxiliaryPort;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.SaveAuxiliaryPort;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class AuxiliaryServiceConfig {

    @Bean
    CreateAuxiliaryService createAuxiliaryService(CheckAuxiliaryNameUniquePort checkNameUniquePort, SaveAuxiliaryPort saveAuxiliaryPort) {
        return new CreateAuxiliaryService(checkNameUniquePort, saveAuxiliaryPort);
    }

    @Bean
    ListAuxiliariesService listAuxiliariesService(LoadAuxiliariesPort loadAuxiliariesPort) {
        return new ListAuxiliariesService(loadAuxiliariesPort);
    }

    @Bean
    UpdateAuxiliaryService updateAuxiliaryService(LoadAuxiliaryPort loadAuxiliaryPort,
                                                  CheckAuxiliaryNameUniqueForUpdatePort checkNameUniquePort,
                                                  SaveAuxiliaryPort saveAuxiliaryPort) {
        return new UpdateAuxiliaryService(loadAuxiliaryPort, checkNameUniquePort, saveAuxiliaryPort);
    }

    @Bean
    DeleteAuxiliaryService deleteAuxiliaryService(LoadAuxiliaryPort loadAuxiliaryPort, SaveAuxiliaryPort saveAuxiliaryPort) {
        return new DeleteAuxiliaryService(loadAuxiliaryPort, saveAuxiliaryPort);
    }
}
