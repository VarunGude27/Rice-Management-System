package Backend.entites;

import Backend.dtos.RiceDto;
import jakarta.persistence.*;

import java.util.Date;

@Entity
@Table(name = "rice")
public class Rice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "rice_name" , nullable = false)
    private String riceName;

    @Column(name = "price_per_kg" , nullable = false)
    private Double pricePerKg;

    @Column(name = "quantity" , nullable = false)
    private Integer quantityAvailable;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String image;

    @ManyToOne
    @JoinColumn(name = "owner_id")
    private Client owner;


    @Temporal(TemporalType.TIMESTAMP)
    private Date createdDate;

    @PrePersist
    protected void onCreate() {
        createdDate = new Date();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getRiceName() {
        return riceName;
    }

    public void setRiceName(String riceName) {
        this.riceName = riceName;
    }

    public Double getPricePerKg() {
        return pricePerKg;
    }

    public void setPricePerKg(Double pricePerKg) {
        this.pricePerKg = pricePerKg;
    }

    public Integer getQuantityAvailable() {
        return quantityAvailable;
    }

    public void setQuantityAvailable(Integer quantityAvailable) {
        this.quantityAvailable = quantityAvailable;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public Client getOwner() {
        return owner;
    }

    public void setOwner(Client owner) {
        this.owner = owner;
    }

    public Date getCreatedDate() {
        return createdDate;
    }

    public void setCreatedDate(Date createdDate) {
        this.createdDate = createdDate;
    }

    public RiceDto getDto() {

        RiceDto riceDto = new RiceDto();

        riceDto.setId(id);
        riceDto.setRiceName(riceName);
        riceDto.setPricePerKg(pricePerKg);
        riceDto.setQuantityAvailable(quantityAvailable);
        riceDto.setImage(image);

        if(owner != null){
            riceDto.setOwnerId(owner.getId());
        }


        return riceDto;
    }


}
