import { KycRepository, EmergencyRepository } from "../../../repositories/kyc-emergency.repository.js";
import { KycModel } from "../../../models/kyc.model.js";
import { EmergencyContactModel } from "../../../models/emergency.model.js";

describe("Unit: KYC & Emergency Repository", () => {
  let kycRepo: KycRepository;
  let emergencyRepo: EmergencyRepository;

  beforeAll(async () => {
    await KycModel.deleteMany({});
    await EmergencyContactModel.deleteMany({});
    kycRepo = new KycRepository();
    emergencyRepo = new EmergencyRepository();
  });

  describe("KycRepository", () => {
    let kycId: string;

    test("should create KYC record", async () => {
      const record = await kycRepo.create({
        userId: "user-123",
        fullName: "Test User",
        documentType: "Citizenship",
        documentFrontUrl: "http://front.jpg",
        selfieUrl: "http://selfie.jpg",
        documentNumber: "123-456",
        status: "Pending"
      });
      expect(record.userId).toBe("user-123");
      expect(record.status).toBe("Pending");
      kycId = record._id.toString();
    });

    test("should find KYC by user ID", async () => {
      const records = await kycRepo.findByUserId("user-123");
      expect(records.length).toBeGreaterThan(0);
      expect(records[0].userId).toBe("user-123");
    });

    test("should find latest KYC by user ID", async () => {
      const record = await kycRepo.findLatestByUserId("user-123");
      expect(record?.userId).toBe("user-123");
    });

    test("should get all KYC records", async () => {
      const records = await kycRepo.getAll();
      expect(records.length).toBeGreaterThan(0);
    });

    test("should update KYC status", async () => {
      const updated = await kycRepo.updateStatus(kycId, "Approved", "Looks good");
      expect(updated?.status).toBe("Approved");
      expect(updated?.reviewNote).toBe("Looks good");
    });

    test("should delete KYC by ID", async () => {
      await kycRepo.deleteById(kycId);
      const record = await KycModel.findById(kycId);
      expect(record).toBeNull();
    });
  });

  describe("EmergencyRepository", () => {
    let contactId: string;

    test("should seed default contacts", async () => {
      await emergencyRepo.seedDefaultContacts();
      const records = await emergencyRepo.getAll();
      expect(records.length).toBeGreaterThan(0);
    });

    test("should create a new emergency contact", async () => {
      const contact = await emergencyRepo.create({
        category: "Public Emergency",
        name: "Test Name",
        number: "1234567890",
        isActive: true
      });
      expect(contact.name).toBe("Test Name");
      contactId = contact._id.toString();
    });

    test("should get all active contacts", async () => {
      const active = await emergencyRepo.getAll();
      const allTestContacts = active.filter(c => c.name === "Test Name");
      expect(allTestContacts.length).toBe(1);
    });

    test("should update an emergency contact", async () => {
      const updated = await emergencyRepo.update(contactId, { name: "Updated Name" });
      expect(updated?.name).toBe("Updated Name");
    });

    test("should delete an emergency contact by ID", async () => {
      await emergencyRepo.deleteById(contactId);
      const record = await EmergencyContactModel.findById(contactId);
      expect(record).toBeNull();
    });
  });
});
