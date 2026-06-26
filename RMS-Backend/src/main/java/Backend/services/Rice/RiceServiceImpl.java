package Backend.services.Rice;

import Backend.dtos.RiceDto;
import Backend.entites.Client;
import Backend.entites.Rice;
import Backend.repository.ClientRepository;
import Backend.repository.RiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class RiceServiceImpl implements RiceService {

    @Autowired
    private RiceRepository riceRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Override
    public RiceDto addRice(RiceDto riceDto) {

        Rice rice = new Rice();

        rice.setRiceName(riceDto.getRiceName());
        rice.setPricePerKg(riceDto.getPricePerKg());
        rice.setQuantityAvailable(riceDto.getQuantityAvailable());
        rice.setImage(riceDto.getImage());

        Client owner = clientRepository.findById(riceDto.getOwnerId())
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        rice.setOwner(owner);

        Rice savedRice = riceRepository.save(rice);

        return savedRice.getDto();
    }
}
