package Backend.services.Rice;

import Backend.dtos.RiceDto;
import org.springframework.stereotype.Service;

@Service
public interface RiceService {

    RiceDto addRice(RiceDto riceDto);
}
