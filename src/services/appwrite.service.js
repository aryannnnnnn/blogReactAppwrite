import config from "../config/config";
import { Client, ID, TablesDB, Storage, Query } from "appwrite";

export class Appwrite {
  client = new Client();
  database;
  storage;

  constructor() {
    this.client
      .setEndpoint(config.appwriteUrl)
      .setProject(config.projectId)
    this.database = new TablesDB(this.client);
    this.storage = new Storage(this.client);
  }

  async createPost({
    title,
    content,
    featured_image,
    status,
    user_id,
    slug
  }) {
    const dbId = config.databaseId
    const collectionId = config.collectionId
    try {
      return await this.database.createRow({
        databaseId: dbId,
        collectionId: collectionId,
        rowId: slug,
        data: {
          title,
          content,
          featured_image,
          status,
          user_id
        }
      });
    } catch (error) {
      console.error(error);
      return false;
    }
  }

  async updatePost({
    title,
    content,
    featured_image,
    status,
    slug
  }) {
    const dbId = config.databaseId
    const collectionId = config.collectionId
    try {
      return await this.database.updateRow({
        databaseId: dbId,
        collectionId: collectionId,
        rowId: slug,
        data: {
          title,
          content,
          featured_image,
          status
        }
      })
    } catch (error) {
      console.error(error)
      return false;
    }
  }

  async removePost({
    slug
  }) {
    const dbId = config.databaseId
    const collectionId = config.collectionId
    try {
      return await this.database.deleteRow({
        databaseId: dbId,
        collectionId: collectionId,
        rowId: slug
      })
    } catch (error) {
      console.error(error)
      return false;
    }
  }

  async getPostById({
    slug
  }) {
    const dbId = config.databaseId
    const collectionId = config.collectionId
    try {
      return await this.database.getRow({
        databaseId: dbId,
        collectionId: collectionId,
        rowId: slug
      })
    } catch (error) {
      console.error(error)
      return false;
    }
  }

  async getActivePosts() {
    const dbId = config.databaseId
    const collectionId = config.collectionId
    try {
      return await this.database.listRows({
        databaseId: dbId,
        collectionId: collectionId,
        queries: [
          Query.equal('status', "active")
        ]
      })
    } catch (error) {
      console.error(error)
      return false;
    }
  }

  async queryData(query) {
    const dbId = config.databaseId
    const collectionId = config.collectionId
    try {
      return await this.database.listRows({
        databaseId: dbId,
        collectionId: collectionId,
        queries: query
      })
    } catch (error) {
      console.error(error)
      return false;
    }
  }

  async uploadFile(file) {
    const bucketId = config.bucketId;
    try {
      return await this.storage.createFile({
        bucketId: bucketId,
        fileId: ID.unique(),
        file
      })
    } catch (error) {
      console.error((error))
      return false;
    }
  }

  async deleteFile(fileId) {
    const bucketId = config.bucketId;
    try {
      return await this.storage.deleteFile({
        bucketId: bucketId,
        fileId: fileId
      })
    } catch (error) {
      console.error(error)
      return false
    }
  }

  getFilePreview(fileId) {
    const bucketId = config.bucketId;
    return this.getFilePreview({
      bucketId: bucketId,
      fileId: fileId
    })
  }
}

const appwriteService = new Appwrite();

export default appwriteService
